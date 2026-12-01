"use client";

import { useLanguage } from "@/components/i18n/use-language";
import {
  Box,
  CalendarDays,
  Clock,
  Flower2,
  Frame,
  Gem,
  Heart,
  Leaf,
  Package,
  Sparkles,
  Store,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { ChoiceGroup, TextAreaField, TextField, Tip } from "./fields";
import OrderWizard from "./order-wizard";

const DAY = 24 * 60 * 60 * 1000;
const OCCASION_ICONS = [Heart, Leaf, Gem, Flower2];
const STYLE_ICONS = [Frame, Gem, Box, Sparkles];
const ARRIVAL_ICONS = [Package, Store, Truck];

/** Friendly guidance based on how fresh the flowers are. */
function FreshnessTip({ eventDate }: { eventDate: string }) {
  const { t } = useLanguage();
  const f = t.flowerForm;

  if (!eventDate) {
    return (
      <Tip icon={Clock}>
        <strong>{f.timingStrong}</strong>
        {f.timingDefault}
      </Tip>
    );
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((new Date(`${eventDate}T00:00`).getTime() - today.getTime()) / DAY);

  if (days > 0) {
    return <Tip icon={CalendarDays}>{f.timingFuture}</Tip>;
  }
  if (days >= -5) {
    return <Tip icon={Sparkles}>{f.timingRecent}</Tip>;
  }
  return (
    <Tip icon={Clock} tone="warn">
      {f.timingOld}
    </Tip>
  );
}

function EventDetails() {
  const { t } = useLanguage();
  const f = t.flowerForm;
  const [eventDate, setEventDate] = useState("");
  return (
    <>
      <ChoiceGroup
        name="occasion"
        legend={f.occasionLegend}
        required
        options={f.occasions.map((option, index) => ({
          ...option,
          icon: OCCASION_ICONS[index],
        }))}
      />
      <div className="space-y-4">
        <TextField
          name="eventDate"
          label={f.eventDateLabel}
          type="date"
          required
          value={eventDate}
          onChange={(e) => setEventDate(e.currentTarget.value)}
          className="sm:max-w-xs"
        />
        <FreshnessTip eventDate={eventDate} />
      </div>
      <ChoiceGroup
        name="arrangementSize"
        legend={f.arrangementLegend}
        columns={4}
        defaultValue="Medium"
        options={f.arrangements}
      />
      <TextAreaField
        name="flowerDescription"
        label={f.flowerDescLabel}
        hint={f.flowerDescHint}
        placeholder={f.flowerDescPlaceholder}
      />
    </>
  );
}

export default function FlowerForm() {
  const { t } = useLanguage();
  const f = t.flowerForm;

  return (
    <OrderWizard
      service="flowers"
      serviceLabel={f.serviceLabel}
      icon={Flower2}
      steps={[
        {
          title: f.stepFlowersTitle,
          description: f.stepFlowersDesc,
          content: <EventDetails />,
        },
        {
          title: f.stepKeepsakeTitle,
          description: f.stepKeepsakeDesc,
          content: (
            <>
              <ChoiceGroup
                name="style"
                legend={f.styleLegend}
                required
                options={f.styles.map((option, index) => ({
                  ...option,
                  icon: STYLE_ICONS[index],
                }))}
              />
              <ChoiceGroup
                name="extras"
                legend={f.extrasLegend}
                type="checkbox"
                hint={f.extrasHint}
                options={f.extras}
              />
              <ChoiceGroup
                name="arrival"
                legend={f.arrivalLegend}
                required
                defaultValue="Ship flowers"
                options={f.arrivals.map((option, index) => ({
                  ...option,
                  icon: ARRIVAL_ICONS[index],
                }))}
              />
            </>
          ),
        },
      ]}
    />
  );
}
