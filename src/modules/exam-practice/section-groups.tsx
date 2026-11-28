"use client";
import { useState } from "react";
import type { PracticeQuestion, PracticeReveal } from "./types";

type Section = { id: string; title: string };
type Task = { name: string; sections: { id: string; range: string; title: string }[] };
type Group = { name: string; tasks: Task[]; ids: string[] };

/**
 * TOEFL's practice rail (owner 2026-11-28: "organize the very long sections"): its 55 sections ("Reading 1 ·
 * Complete the Words 1–10") grouped by module, then by task, so only the open module's tasks are listed and a task
 * with several sets shows them as numbered chips. The open module is the current section's unless another is opened.
 */
export function groupSections(sections: Section[]): Group[] {
  const groups: Group[] = [];
  for (const section of sections) {
    const cut = section.title.indexOf(" · ");
    const name = cut < 0 ? section.title : section.title.slice(0, cut), rest = cut < 0 ? "" : section.title.slice(cut + 3);
    const match = rest.match(/^(.*?)\s+(\d+(?:–\d+)?)$/);
    const task = match ? match[1] : rest || name, range = match ? match[2] : "";
    let group = groups.at(-1);
    if (group?.name !== name) groups.push(group = { name, tasks: [], ids: [] });
    let last = group.tasks.at(-1);
    if (last?.name !== task) group.tasks.push(last = { name: task, sections: [] });
    last.sections.push({ id: section.id, range, title: section.title });
    group.ids.push(section.id);
  }
  return groups;
}

export function GroupedSectionNav({ sections, questions, reveals, current, onOpen }: {
  sections: Section[]; questions: PracticeQuestion[]; reveals: Record<string, PracticeReveal>; current: string; onOpen: (id: string) => void;
}) {
  const groups = groupSections(sections);
  const home = groups.find(group => group.ids.includes(current))?.name;
  // A module opened by hand stays open until the current section moves to another module.
  const [chosen, setChosen] = useState<{ home?: string; name: string } | null>(null);
  const open = chosen && chosen.home === home ? chosen.name : home;
  const count = (ids: string[]) => {
    const list = questions.filter(q => ids.includes(q.section));
    return { done: list.filter(q => reveals[q.id]).length, total: list.length };
  };
  return <nav className="practice-sections practice-groups" aria-label="Хэсгүүд">{groups.map(group => {
    const expanded = group.name === open, { done, total } = count(group.ids);
    return <div className="practice-group" key={group.name} data-current={group.name === home ? "" : undefined}>
      <button type="button" className="practice-group-head" aria-expanded={expanded} onClick={() => setChosen({ home, name: expanded ? "" : group.name })}>
        <span>{group.name}</span><small>{done} / {total}</small>
        <i aria-hidden="true" style={{ inlineSize: (total ? 100 * done / total : 0) + "%" }} />
      </button>
      {expanded ? <div className="practice-group-tasks">{group.tasks.map(task => task.sections.length === 1
        ? <button key={task.sections[0].id} type="button" className="practice-group-task" aria-current={task.sections[0].id === current ? "true" : undefined} title={task.sections[0].title} onClick={() => onOpen(task.sections[0].id)}>
            <span>{task.name}{task.sections[0].range ? " " + task.sections[0].range : ""}</span><small>{count([task.sections[0].id]).done} / {count([task.sections[0].id]).total}</small>
          </button>
        : <div className="practice-group-set" key={task.name}><p>{task.name}</p><div>{task.sections.map(section => {
            const { done: d, total: t } = count([section.id]);
            return <button key={section.id} type="button" aria-current={section.id === current ? "true" : undefined} data-done={t && d === t ? "" : undefined} title={section.title} aria-label={section.title + " · " + d + " / " + t} onClick={() => onOpen(section.id)}>{section.range}</button>;
          })}</div></div>)}</div> : null}
    </div>;
  })}</nav>;
}
