"use client";

import { useReducedMotion } from "@/components/providers/use-reduced-motion";
import { useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RotateCcw } from "lucide-react";
import {
  Suspense,
  useEffect,
  useId,
  useMemo,
  useRef,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { Box3, MathUtils, PropertyBinding, Vector3, type Group } from "three";

export type ViewerLabels = {
  label: string;
  pointerHint: string;
  dragHint: string;
  keyboardHint: string;
  reset: string;
};

type Input = {
  yaw: number;
  pitch: number;
  hoverYaw: number;
  hoverPitch: number;
  invalidate: (() => void) | null;
};

const DEFAULT_PITCH = 0.23;
const DEFAULT_YAW = -0.12;
const PITCH_LIMIT = Math.PI / 3;
const MAX_TILT = MathUtils.degToRad(10);
const ROTATION_STEP = Math.PI / 12;
const FRAME_EPSILON = 0.0005;

function Plaque({
  input,
  reducedMotion,
  onReady,
}: {
  input: { current: Input };
  reducedMotion: boolean;
  onReady: () => void;
}) {
  const { scene } = useGLTF("/Untitled.glb", false, false);
  const yaw = useRef<Group>(null);
  const pitch = useRef<Group>(null);
  const invalidate = useThree((state) => state.invalidate);

  const { model, offset, scale } = useMemo(() => {
    const source = scene.getObjectByName(PropertyBinding.sanitizeNodeName("Keepsake plaque"));
    if (!source) throw new Error("Keepsake plaque mesh is missing from the GLB.");

    const model = source.clone();
    const bounds = new Box3().setFromObject(model);
    const { x, y, z } = bounds.getSize(new Vector3());
    return {
      model,
      offset: bounds.getCenter(new Vector3()).negate(),
      scale: 2 / Math.max(x, y, z),
    };
  }, [scene]);

  useEffect(onReady, [onReady]);
  useEffect(() => {
    invalidate();
  }, [invalidate, reducedMotion]);

  useFrame((_, delta) => {
    if (!yaw.current || !pitch.current) return;

    const controls = input.current;
    const targetYaw = controls.yaw + (reducedMotion ? 0 : controls.hoverYaw);
    const targetPitch = controls.pitch + (reducedMotion ? 0 : controls.hoverPitch);
    const yawError = Math.abs(targetYaw - yaw.current.rotation.y);
    const pitchError = Math.abs(targetPitch - pitch.current.rotation.x);

    if (reducedMotion || Math.max(yawError, pitchError) < FRAME_EPSILON) {
      yaw.current.rotation.y = targetYaw;
      pitch.current.rotation.x = targetPitch;
      return;
    }

    const step = Math.min(delta, 1 / 30);
    yaw.current.rotation.y = MathUtils.damp(yaw.current.rotation.y, targetYaw, 17, step);
    pitch.current.rotation.x = MathUtils.damp(pitch.current.rotation.x, targetPitch, 17, step);
    invalidate();
  });

  return (
    <group ref={yaw} rotation-y={DEFAULT_YAW}>
      <group ref={pitch} rotation-x={DEFAULT_PITCH}>
        {/* The exported plaque lies in the XZ plane with its artwork facing +Y. */}
        <group rotation-x={Math.PI / 2} scale={scale}>
          <group position={offset}>
            <primitive object={model} />
          </group>
        </group>
      </group>
    </group>
  );
}

function ContextLossListener({ onUnavailable }: { onUnavailable: () => void }) {
  const canvas = useThree((state) => state.gl.domElement);
  useEffect(() => {
    canvas.addEventListener("webglcontextlost", onUnavailable);
    return () => canvas.removeEventListener("webglcontextlost", onUnavailable);
  }, [canvas, onUnavailable]);
  return null;
}

export default function KeepsakeViewer({
  label,
  labels,
  ready,
  onReady,
  onUnavailable,
}: {
  label: string;
  labels: ViewerLabels;
  ready: boolean;
  onReady: () => void;
  onUnavailable: () => void;
}) {
  const reducedMotion = useReducedMotion();
  const keyboardHintId = useId();
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const input = useRef<Input>({
    yaw: DEFAULT_YAW,
    pitch: DEFAULT_PITCH,
    hoverYaw: 0,
    hoverPitch: 0,
    invalidate: null,
  });

  useEffect(() => {
    if (!reducedMotion) return;
    input.current.hoverYaw = 0;
    input.current.hoverPitch = 0;
  }, [reducedMotion]);

  function clearHover() {
    const controls = input.current;
    controls.hoverYaw = 0;
    controls.hoverPitch = 0;
    controls.invalidate?.();
  }

  function rotate(yawDelta: number, pitchDelta: number) {
    const controls = input.current;
    controls.yaw += yawDelta;
    controls.pitch = MathUtils.clamp(controls.pitch + pitchDelta, -PITCH_LIMIT, PITCH_LIMIT);
    controls.invalidate?.();
  }

  function reset() {
    input.current.yaw = DEFAULT_YAW;
    input.current.pitch = DEFAULT_PITCH;
    clearHover();
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    clearHover();
  }

  function movePointer(event: PointerEvent<HTMLDivElement>) {
    const { clientX, clientY, currentTarget, pointerId, pointerType } = event;
    const activeDrag = drag.current;
    const bounds = currentTarget.getBoundingClientRect();

    if (activeDrag?.id === pointerId) {
      const sensitivity = Math.PI / bounds.width;
      const pitchDelta = pointerType === "touch" ? 0 : (clientY - activeDrag.y) * sensitivity;
      rotate((clientX - activeDrag.x) * sensitivity, pitchDelta);
      activeDrag.x = clientX;
      activeDrag.y = clientY;
      return;
    }

    if (pointerType !== "mouse" || reducedMotion || event.buttons !== 0) return;
    const controls = input.current;
    controls.hoverYaw = (2 * (clientX - bounds.left) / bounds.width - 1) * MAX_TILT;
    controls.hoverPitch = (2 * (clientY - bounds.top) / bounds.height - 1) * MAX_TILT;
    controls.invalidate?.();
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id === event.pointerId) drag.current = null;
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case "ArrowLeft":
        rotate(-ROTATION_STEP, 0);
        break;
      case "ArrowRight":
        rotate(ROTATION_STEP, 0);
        break;
      case "ArrowUp":
        rotate(0, -ROTATION_STEP);
        break;
      case "ArrowDown":
        rotate(0, ROTATION_STEP);
        break;
      case "Home":
        reset();
        break;
      default:
        return;
    }
    event.preventDefault();
    clearHover();
  }

  return (
    <div
      className="shop-keepsake-viewer"
      data-ready={ready}
      data-reduced-motion={reducedMotion}
      aria-hidden={!ready}
      inert={!ready}
    >
      <div
        className="shop-keepsake-surface"
        role="group"
        aria-label={label}
        aria-describedby={keyboardHintId}
        tabIndex={0}
        onPointerDown={startDrag}
        onPointerMove={movePointer}
        onPointerLeave={clearHover}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onKeyDown={onKeyDown}
      >
        <div className="shop-keepsake-canvas" aria-hidden="true">
          <Canvas
            camera={{ position: [0, 0, 3.7], fov: 37 }}
            dpr={[1, 1.5]}
            frameloop="demand"
            flat
            style={{ pointerEvents: "none" }}
            onCreated={({ invalidate }) => {
              input.current.invalidate = invalidate;
            }}
          >
            <hemisphereLight args={["#ffffff", "#bccdd4", 1.1]} />
            <directionalLight position={[-3, 4, 5]} intensity={1.6} />
            <directionalLight position={[3, -1, -2]} intensity={0.85} />
            <ContextLossListener onUnavailable={onUnavailable} />
            <Suspense fallback={null}>
              <Plaque input={input} reducedMotion={reducedMotion} onReady={onReady} />
            </Suspense>
          </Canvas>
        </div>
        <span id={keyboardHintId} className="sr-only">{labels.keyboardHint}</span>
      </div>
      {ready ? (
        <>
          <span className="shop-keepsake-hint" aria-hidden="true">
            <span className="shop-keepsake-pointer-hint">{labels.pointerHint}</span>
            <span className="shop-keepsake-drag-hint">{labels.dragHint}</span>
          </span>
          <button type="button" className="shop-keepsake-reset" aria-label={labels.reset} onClick={reset}>
            <RotateCcw size={18} aria-hidden="true" />
          </button>
        </>
      ) : null}
    </div>
  );
}
