"use client";

import { useLanguage } from "@/components/i18n/use-language";
import { ChoiceGroup } from "./fields";

export default function FlowerFields() {
  const { t } = useLanguage();
  const f = t.flowerForm;

  return (
    <>
      <ChoiceGroup name="occasion" legend={f.occasionLegend} columns={3} required options={f.occasions} />
      <ChoiceGroup name="arrival" legend={f.arrivalLegend} options={f.arrivals} required />
    </>
  );
}
