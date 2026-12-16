"use client";
import { Booklet } from "./booklet";
import { Booth } from "./booth";
import { Focus } from "./focus";
import { Inbox } from "./inbox";
import { PreviewPill } from "./parts";
import { sections, type SectionId } from "./sample";
import { Strip } from "./strip";
import { useSitting } from "./use-sitting";
import "./exam-layouts.css";

const layouts = [Booth, Strip, Focus, Booklet, Inbox];

export function LayoutPreview({ option, section }: { option: number; section: SectionId }) {
  return <Sitting key={option + section} option={option} section={section} />;
}

function Sitting({ option, section }: { option: number; section: SectionId }) {
  const s = useSitting(sections[section]);
  const Layout = layouts[option - 1];
  return <><Layout s={s} /><PreviewPill option={option} section={section} /></>;
}
