"use client";

import { useLanguage } from "@/components/i18n/use-language";
import type { OrderFields } from "@/lib/order-validation";
import type { UseFormRegister } from "react-hook-form";
import { ChoiceGroup } from "./fields";

export default function FlowerFields({ register }: { register: UseFormRegister<OrderFields> }) {
  const { t } = useLanguage();
  const copy = t.orderFlow;

  return (
    <ChoiceGroup
      name="arrival"
      registration={register("arrival")}
      legend={copy.arrivalLegend}
      options={copy.arrivals}
      required
    />
  );
}
