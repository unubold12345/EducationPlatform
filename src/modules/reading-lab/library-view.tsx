// Workshop → Номын сан's pages on the server (owner requests 2026-11-23: "make it very organized, /library/harry-potter …
// do not try put everything in one page … do not show chapters in library page when clicked on … do it like professional
// websites"). One page per screen: the shelf (covers in a grid; a card is a link), a book (cover, numbers, contents: one
// link per part), a part (the JLPT/HSK/TOPIK deck page's layout: hero, numbered path of parts, the part with its tools,
// previous and next). The interactive pieces are in library-client.tsx.
import Link from "next/link";
import type { CSSProperties } from "react";
import { Icon } from "@/modules/workspace/icons";
import { BookHero, BookPage, LessonHead, bookButton } from "@/components/book-page";
import deck from "@/components/book-page.module.css";
import { subscriptionPlans } from "@/modules/subscriptions/plans";
import {
  BOOK_SLOTS, LIBRARY_PATH, bookHref, bookPages, partHref, partLabel,
  type BookPracticeMark, type BookShelf, type BookSummary,
} from "./books";
import { DeleteBook, FlashNote, PartTools, PathFocus, ReadButton } from "./library-client";
import { PartHighlights, PartReader } from "./library-reader";
import { collapse, type BookSummaryView } from "./book-help";
import { paragraphs, type BookHighlight, type SavedHighlight } from "./book-highlights";
import ui from "./library.module.css";

const number = (value: number) => value.toLocaleString("en-US");
const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ulaanbaatar" });
/** The Pro plans on sale, named where the library is locked (by tier: a later JLPT, HSK or TOPIK Pro is listed too). */
export const proPlanNames = () => subscriptionPlans.filter(plan => plan.tier === "pro").map(plan => plan.shortTitle);
const partsOf = (book: Pick<BookSummary, "chapters">) => book.chapters.flatMap(chapter => chapter.parts.map(part => ({ chapter, part })));
const markOf = (marks: readonly BookPracticeMark[], bookId: string, part: number) => marks.find(mark => mark.bookId === bookId && mark.part === part) ?? null;
const share = (value: string): CSSProperties => ({ "--share": value } as CSSProperties);

/** One of six cover colours, the same for a title every time. */
function tone(title: string) {
  let hash = 0;
  for (const char of title) hash = (hash * 31 + (char.codePointAt(0) ?? 0)) >>> 0;
  return hash % 6;
}
function BookCover({ title, author, locked = false }: { title: string; author: string | null; locked?: boolean }) {
  return <span className={ui.cover} data-tone={tone(title)} data-long={title.length > 34 ? "" : undefined} aria-hidden="true">
    <span className={ui.coverTitle}>{title}</span>
    {author ? <span className={ui.coverAuthor}>{author}</span> : <span />}
    {locked ? <span className={ui.coverBadge}>Pro</span> : null}
  </span>;
}
function Back({ href, label }: { href: string; label: string }) {
  return <Link className={ui.back} href={href} prefetch={false}><Icon name="arrow" size={15} className={ui.backIcon} />{label}</Link>;
}

/** Without Pro (or signed out): what the library is and the plans that open it; saved books stay, locked. */
function Locked({ guest, proPlans, saved }: { guest: boolean; proPlans: string[]; saved: number }) {
  return <section className={ui.panel} data-books-locked="" aria-labelledby="library-locked">
    <span className={ui.panelMark} aria-hidden="true"><Icon name="library" size={26} /></span>
    <h2 id="library-locked">Номын сан Pro багцад нээгдэнэ</h2>
    <p>Өөрийн EPUB, PDF номоо тавиурт нэмээд бүлэг бүрээр уншиж, асуулт болон шинэ үгсийн жагсаалт үүсгэнэ.{proPlans.length ? ` Нээгдэх багц: ${proPlans.join(", ")}.` : ""}</p>
    {saved ? <p>Таны {saved} ном хадгалагдсан; Pro багцаа сунгахад буцаж нээгдэнэ.</p> : null}
    <div className={ui.actions}>
      {guest ? <Link className={bookButton.primary} href={`/login?next=${encodeURIComponent(LIBRARY_PATH)}`} prefetch={false}>Нэвтрэх</Link> : null}
      <Link className={guest ? bookButton.secondary : bookButton.primary} href="/workspace/plans" prefetch={false}>Багц сонгох</Link>
    </div>
  </section>;
}

/** The shelf: the student's books as covers; each opens its own page. `shelf` is null for a guest. */
export function ShelfView({ shelf, marks, proPlans }: { shelf: BookShelf | null; marks: BookPracticeMark[]; proPlans: string[] }) {
  const pro = shelf?.pro ?? false, books = shelf?.books ?? [];
  const full = shelf ? books.length >= shelf.capacity : false;
  return <div className={`wsp-page ${ui.page}`}>
    <Back href="/workspace/workshop" label="Workshop" />
    <header className={ui.shelfHead}>
      <div>
        <p className={ui.eyebrow}>Workshop · Pro</p>
        <h1>Номын сан</h1>
        <p className={ui.lede}>Өөрийн EPUB, PDF номоо тавиурт нэмээд бүлэг бүрээр уншина. Хэсэг бүрээс унших асуулт, шинэ үгсийн жагсаалт үүсгэж, үгсээ Үгсийн сандаа хадгална.</p>
      </div>
      {pro && shelf ? <div className={ui.headActions}>
        <span className={ui.count} data-book-count="">{books.length} / {shelf.capacity} ном</span>
        <Link className={bookButton.primary} href={`${LIBRARY_PATH}/add`} prefetch={false} data-book-add=""><Icon name="plus" size={17} />Ном нэмэх</Link>
      </div> : null}
    </header>
    <FlashNote at="shelf" />
    {!pro ? <Locked guest={!shelf} proPlans={proPlans} saved={books.length} /> : null}
    {books.length ? <ul className={ui.grid} aria-label="Миний номнууд">
      {books.map(book => {
        const parts = partsOf(book);
        const done = pro ? parts.filter(({ part }) => markOf(marks, book.id, part.n)).length : 0;
        return <li key={book.id}><Link className={ui.card} href={bookHref(book.slug)} prefetch={false} data-book={book.id} data-locked={pro ? undefined : ""}>
          <BookCover title={book.title} author={book.author} locked={!pro} />
          <span className={ui.cardBody}>
            <strong className={ui.cardTitle}>{book.title}</strong>
            {book.author ? <span className={ui.cardAuthor}>{book.author}</span> : null}
            <span className={ui.cardMeta}>{number(book.chapters.length)} бүлэг · ~{number(bookPages(book.words))} хуудас</span>
            {pro ? <>
              <span className={ui.bar} aria-hidden="true"><i style={share(`${parts.length ? Math.round(done / parts.length * 100) : 0}%`)} /></span>
              <span className={ui.cardMeta}>{done ? `${done}/${parts.length} хэсэгт дасгал` : "Дасгал хийгээгүй"}</span>
            </> : <span className={ui.cardMeta}>Түгжигдсэн</span>}
          </span>
        </Link></li>;
      })}
      {pro && shelf ? <li>{full && !shelf.canBuy ? <div className={ui.addCard} data-book-add-card="">
        <strong>Тавиур дүүрсэн</strong><span>Хамгийн ихдээ {BOOK_SLOTS.max} ном. Шинэ ном нэмэхийн өмнө нэгийг нь устгана уу.</span>
      </div> : <Link className={ui.addCard} href={`${LIBRARY_PATH}/add`} prefetch={false} data-book-add-card="">
        <span className={ui.addPlus} aria-hidden="true"><Icon name="plus" size={22} /></span>
        <strong>{full ? "Тавиур дүүрсэн" : "Ном нэмэх"}</strong>
        <span>{full ? `Зай нэмэх · ${BOOK_SLOTS.credits} шар кредит` : `${shelf.capacity - books.length} зай сул`}</span>
      </Link>}</li> : null}
    </ul> : pro ? <section className={ui.panel} aria-labelledby="library-empty">
      <span className={ui.panelMark} aria-hidden="true"><Icon name="library" size={26} /></span>
      <h2 id="library-empty">Тавиур хоосон байна</h2>
      <p>Эхний номоо нэмнэ үү: EPUB эсвэл текст давхаргатай PDF. Номыг таны хөтөч дээр уншиж бүлгүүдийг нь харуулна; ном уншиж, хадгалахад кредит гарахгүй.</p>
      <div className={ui.actions}><Link className={bookButton.primary} href={`${LIBRARY_PATH}/add`} prefetch={false} data-book-add-first=""><Icon name="plus" size={17} />Эхний номоо нэмэх</Link></div>
    </section> : null}
  </div>;
}

/** A book's page: its cover and numbers, reading and delete, and the contents (one link per part, nothing opens in place). */
export function BookView({ shelf, book, marks, highlights, proPlans }: {
  shelf: BookShelf; book: BookSummary; marks: BookPracticeMark[]; highlights: BookHighlight[]; proPlans: string[];
}) {
  const pro = shelf.pro;
  const parts = partsOf(book);
  const marked = pro ? parts.flatMap(({ chapter, part }) => {
    const items = highlights.filter(item => item.part === part.n);
    return items.length ? [{ chapter, part, items }] : [];
  }) : [];
  const done = parts.filter(({ part }) => markOf(marks, book.id, part.n)).length;
  return <div className={`wsp-page ${ui.page}`}>
    <Back href={LIBRARY_PATH} label="Номын сан" />
    <FlashNote at={"book:" + book.id} />
    <header className={ui.bookHero}>
      <BookCover title={book.title} author={book.author} locked={!pro} />
      <div className={ui.bookInfo}>
        <p className={ui.eyebrow}>{book.author ?? "Өөрийн ном"}</p>
        <h1>{book.title}</h1>
        <dl className={ui.stats}>
          <div><dt>Бүлэг</dt><dd>{number(book.chapters.length)}</dd></div>
          <div><dt>Үг</dt><dd>{number(book.words)}</dd></div>
          <div><dt>Хуудас</dt><dd>~{number(bookPages(book.words))}</dd></div>
          {pro ? <div><dt>Дасгалтай хэсэг</dt><dd>{done} / {parts.length}</dd></div> : null}
        </dl>
        <p className={ui.fine}>{book.sourceKind.toUpperCase()} · {day.format(new Date(book.createdAt))}-нд нэмсэн{book.extraCredits ? ` · нэмэлт үгэнд ${book.extraCredits} кредит` : ""}</p>
        <div className={ui.heroActions}>
          {pro ? <ReadButton bookId={book.id} slug={book.slug} parts={parts.map(({ chapter, part }) => [part.n, partLabel(chapter, part)])} />
            : <Link className={bookButton.primary} href="/workspace/plans" prefetch={false}>Багц сонгох</Link>}
          <DeleteBook id={book.id} title={book.title} />
        </div>
      </div>
    </header>
    {pro ? null : <p className={ui.lockLine} data-books-locked="">Энэ ном түгжигдсэн: Номын сан Pro багцад нээгдэнэ{proPlans.length ? ` (${proPlans.join(", ")})` : ""}. Ном хадгалагдсан хэвээр; багцаа сунгахад буцаж нээгдэнэ.</p>}
    {marked.length ? <section className={ui.contents} aria-labelledby="book-highlights" data-book-highlights="">
      <div className={ui.sectionHead}><h2 id="book-highlights">Тэмдэглэгээ</h2><span>{number(highlights.length)}</span></div>
      <ol className={ui.bookMarks}>{marked.map(({ chapter, part, items }) => <li key={part.n}>
        <Link className={ui.bookMarkPart} href={partHref(book.slug, part.n)} prefetch={false}>{partLabel(chapter, part)}<span>{items.length}</span></Link>
        <ul>{items.map(item => <li key={item.id}>
          <Link className={ui.bookMarkQuote} href={`${partHref(book.slug, part.n)}#h-${item.id}`} prefetch={false} lang={book.script === "latin" ? undefined : book.script}
            data-book-highlight-link={item.id}>{collapse(item.text)}</Link>
        </li>)}</ul>
      </li>)}</ol>
    </section> : null}
    <section className={ui.contents} aria-labelledby="book-contents">
      <div className={ui.sectionHead}><h2 id="book-contents">Агуулга</h2><span>{number(book.chapters.length)} бүлэг · {number(parts.length)} хэсэг</span></div>
      <ol className={ui.toc}>{parts.map(({ chapter, part }, index) => {
        const mark = pro ? markOf(marks, book.id, part.n) : null;
        const split = chapter.parts.length > 1 ? `${chapter.parts.findIndex(item => item.n === part.n) + 1}/${chapter.parts.length}-р хэсэг` : null;
        const row = <>
          <span className={ui.tocNo}>{index + 1}</span>
          <span className={ui.tocTitle}><strong>{chapter.title}</strong>{split ? <small>{split}</small> : null}</span>
          <span className={ui.tocMeta}>{number(part.words)} үг</span>
          <em className={ui.tocMark}>{mark ? mark.best !== null ? `${mark.best}/${mark.total}` : "Дасгалтай" : null}</em>
          <Icon name="arrow" size={16} />
        </>;
        return <li key={part.n}>{pro ? <Link className={ui.tocRow} href={partHref(book.slug, part.n)} prefetch={false} data-book-part={part.n} data-done={mark ? "" : undefined}>{row}</Link>
          : <span className={ui.tocRow} data-locked="">{row}</span>}</li>;
      })}</ol>
    </section>
  </div>;
}

/**
 * A part's page in the deck layout: the book's hero (practice ring), the numbered path of parts (links), the part with
 * its tools and text, previous and next. `text` is null while the library is locked (no Pro).
 */
export function PartView({ shelf, book, marks, n, text, summaries, highlights, proPlans }: {
  shelf: BookShelf; book: BookSummary; marks: BookPracticeMark[]; n: number; text: string | null; summaries: BookSummaryView[]; highlights: SavedHighlight[]; proPlans: string[];
}) {
  const parts = partsOf(book);
  const at = Math.max(0, parts.findIndex(item => item.part.n === n));
  const { chapter, part } = parts[at];
  const prev = at > 0 ? parts[at - 1] : null, next = at < parts.length - 1 ? parts[at + 1] : null;
  const done = parts.filter(item => markOf(marks, book.id, item.part.n)).length;
  const mark = markOf(marks, book.id, n);
  const label = partLabel(chapter, part);
  const hero = <BookHero eyebrow={book.author ?? "Номын сан"} title={book.title}
    stats={[{ label: "Хэсэг", value: `${at + 1} / ${parts.length}` }, { label: "Бүлэг", value: number(book.chapters.length) }, { label: "Ном", value: `~${number(bookPages(book.words))} хуудас` }]}
    ring={shelf.pro ? <div className={deck.heroRing} style={share(`${parts.length ? Math.round(done / parts.length * 360) : 0}deg`)} role="img" aria-label={`${done}/${parts.length} хэсэгт дасгал`}>
      <span><strong>{done}/{parts.length}</strong><small>дасгал</small></span>
    </div> : undefined} />;
  const path = <nav className={deck.path} aria-label="Номын хэсгүүд">
    <div id="library-path" className={deck.pathList}><ol>{parts.map(({ chapter: owner, part: item }, index) => {
      const itemMark = markOf(marks, book.id, item.n);
      return <li key={item.n}><Link href={partHref(book.slug, item.n)} prefetch={false} aria-current={item.n === n ? "page" : undefined} data-reader-part={item.n}>
        <span className={deck.node} data-complete={itemMark ? "true" : undefined} style={itemMark?.total ? share(`${Math.round((itemMark.best ?? 0) / itemMark.total * 360)}deg`) : undefined}><span>{index + 1}</span></span>
        <span className={deck.nodeText}><strong>{partLabel(owner, item)}</strong><small>{number(item.words)} үг{itemMark ? itemMark.best !== null ? ` · ${itemMark.best}/${itemMark.total}` : " · дасгалтай" : ""}</small></span>
      </Link></li>;
    })}</ol></div>
    <PathFocus id="library-path" />
  </nav>;
  return <BookPage back={{ href: bookHref(book.slug), label: book.title }} hero={hero} path={path}>
    <LessonHead eyebrow={`${at + 1}-р хэсэг · ${parts.length}-аас`} title={label} meta={`${number(part.words)} үг · ~${number(bookPages(part.words))} хуудас`} />
    {text === null ? <div className={ui.locked} data-books-locked="">
      <p>Энэ ном түгжигдсэн: Номын сан Pro багцад нээгдэнэ{proPlans.length ? ` (${proPlans.join(", ")})` : ""}. Ном хадгалагдсан хэвээр; багцаа сунгахад буцаж нээгдэнэ.</p>
      <Link className={bookButton.primary} href="/workspace/plans" prefetch={false}>Багц сонгох</Link>
    </div> : <>
      <PartReader url={`/api/workspace/books/${book.id}/parts/${n}`} label={label} script={book.script} initial={highlights}>
        <PartTools book={{ id: book.id, slug: book.slug, title: book.title, script: book.script }} part={n} label={label} chars={part.chars}
          practice={mark ? { best: mark.best, total: mark.total } : null} summaries={summaries} />
        <article className={ui.sheet} data-book-reader="" aria-label={label}>
          <div className={ui.text} data-script={book.script}>{paragraphs(text).map(paragraph => <p key={paragraph.at} data-at={paragraph.at}>{paragraph.text}</p>)}</div>
        </article>
        <PartHighlights script={book.script} />
      </PartReader>
      <nav className={ui.pager} aria-label="Хэсэг солих">
        {prev ? <Link className={bookButton.secondary} href={partHref(book.slug, prev.part.n)} prefetch={false} data-book-prev="">
          <span>← Өмнөх хэсэг</span><small>{partLabel(prev.chapter, prev.part)}</small>
        </Link> : <span />}
        {next ? <Link className={bookButton.secondary} href={partHref(book.slug, next.part.n)} prefetch={false} data-book-next="">
          <span>Дараах хэсэг →</span><small>{partLabel(next.chapter, next.part)}</small>
        </Link> : <Link className={bookButton.secondary} href={bookHref(book.slug)} prefetch={false} data-book-end="">
          <span>Номын төгсгөл</span><small>Агуулга руу буцах</small>
        </Link>}
      </nav>
    </>}
  </BookPage>;
}
