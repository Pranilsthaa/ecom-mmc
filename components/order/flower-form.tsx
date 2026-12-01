"use client";

import { useLanguage } from "@/components/i18n/use-language";
import type { OrderFields } from "@/lib/order-validation";
import type { UseFormRegister } from "react-hook-form";
import { ChoiceGroup } from "./fields";

export default function FlowerFields({ register }: { register: UseFormRegister<OrderFields> }) {
  const { t } = useLanguage();
  const f = t.flowerForm;

  return (
    <>
      <ChoiceGroup name="occasion" registration={register("occasion")} legend={f.occasionLegend} columns={3} required options={f.occasions} />
      <ChoiceGroup name="arrival" registration={register("arrival")} legend={f.arrivalLegend} options={f.arrivals} required />
    </>
  );
}
