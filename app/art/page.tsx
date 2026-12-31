'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import { motion } from 'motion/react'
import { InfiniteSlider } from '@/components/ui/infinite-slider'
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from '@/components/ui/dialog'

const ART_IMG = '/img/art'

type Work = { src: string; title: string; year?: string; note?: string }
type Film = { src: string; title: string; year?: string; note?: string; desc?: string; duration?: string }

// ─────────────────────────────────────────────────────────────
// 把图片文件放进 public/img/art/ 后，在下面对应数组里加一行即可：
//   { src: '/img/art/xxx.jpg', title: '标题', year: '2021', note: '备注' }
// ─────────────────────────────────────────────────────────────

/** 绘画作品（高中艺术生时期） */
const DRAWINGS: Work[] = [
  { src: `${ART_IMG}/drawing-01.jpg`, title: 'Figure sketch', year: '2021', note: 'a classmate' },
  { src: `${ART_IMG}/drawing-02.jpg`, title: 'Plaster bust study', year: '2021', note: 'charcoal' },
  { src: `${ART_IMG}/drawing-03.jpg`, title: 'Plaster bust study', year: '2021', note: 'the Marseillaise warrior, charcoal' },
  { src: `${ART_IMG}/drawing-04.jpg`, title: 'Plaster bust study', year: '2021', note: 'charcoal' },
  { src: `${ART_IMG}/drawing-05.jpg`, title: 'Plaster bust study', year: '2021', note: 'ink' },
  { src: `${ART_IMG}/drawing-06.jpg`, title: 'Plaster bust study', year: '2021', note: 'pencil' },
  { src: `${ART_IMG}/drawing-07.jpg`, title: 'Still life', year: '2021', note: 'a glass of water, ink' },
  { src: `${ART_IMG}/drawing-08.jpg`, title: 'Still life', year: '2021', note: 'structure study, ink' },
  { src: `${ART_IMG}/drawing-09.jpg`, title: 'Still life', year: '2021', note: 'gouache' },
]

/** 摄影 */
const PHOTOGRAPHY: Work[] = [
  { src: `${ART_IMG}/photo-01.jpg`, title: 'Riverside', note: 'children playing at the edge of the city, b/w' },
  { src: `${ART_IMG}/photo-02.jpg`, title: 'Airport, early morning', note: 'luggage carts in line, b/w' },
  { src: `${ART_IMG}/photo-03.jpg`, title: 'Rain walk', note: 'a transparent umbrella, b/w' },
  { src: `${ART_IMG}/photo-04.jpg`, title: 'A balloon', year: '2025', note: 'Kobe, b/w' },
  { src: `${ART_IMG}/photo-05.jpg`, title: 'Wedding & pigeon', year: '2025', note: 'Kobe, b/w' },
  { src: `${ART_IMG}/photo-06.jpg`, title: 'Misty cliff', year: '2025', note: 'Shangri-La, b/w' },
  { src: `${ART_IMG}/photo-07.jpg`, title: 'Visitor', note: 'a sheep through the fence, b/w' },
  { src: `${ART_IMG}/photo-08.jpg`, title: 'Wing', note: 'seagull over dark water, b/w' },
  { src: `${ART_IMG}/photo-09.jpg`, title: 'Joinery', note: 'weathered wood against the sky, b/w' },
  { src: `${ART_IMG}/photo-10.jpg`, title: 'Red water', note: 'reflections' },
  { src: `${ART_IMG}/photo-11.jpg`, title: 'Fishing poles', note: 'nets and poles in the lake' },
  { src: `${ART_IMG}/photo-12.jpg`, title: 'Cloud on water', note: 'a glowing cloud at night' },
  { src: `${ART_IMG}/photo-13.jpg`, title: 'Against the light', note: 'family by the window' },
]

/** 实验影像（mp4 文件，放 public/img/art/） */
const FILMS: Film[] = [
  {
    src: `${ART_IMG}/film-lines-of-life.mp4`,
    title: 'Lines of Life',
    note: '生命的线条 — an experimental film',
    duration: '5 min',
    desc: 'Starting from the lines I kept noticing in the environment — branches of trees against the sky, ripples on a lake surface — this film collects my observations of how nature draws itself, and gradually turns to the people living inside these environments, using the branches of trees as a carrier for my own observations about life.',
  },
  {
    src: `${ART_IMG}/film-the-flock.mp4`,
    title: 'The Flock',
    note: '羊群 — an experimental film',
    duration: '6 min 26 s',
    desc: 'Inspired by the way sheep keep circling around the flock — always in motion, never leaving the group — this film takes the herd as a metaphor for labor in modern capitalist society: how people are turned into labor power, alienated into replaceable parts within the machinery of work, and absorbed into the collective, losing the vivid, individual parts of themselves along the way.',
  },
  {
    src: `${ART_IMG}/film-color-mask.mp4`,
    title: 'Color Mask',
    note: 'an experimental short film',
    duration: '3 min 54 s',
    desc: 'A montage experiment on prejudice and stereotypes. Faces, city grids, caged animals and street scenes are overlaid and tinted until every image wears the same colored mask — a question about how much of what we see in a person is the person, and how much is the filter we put on them.',
  },
]

/** 建筑设计（港大夏令营 / 同济 Digital Future） */
const ARCHITECTURE: Work[] = [
  { src: `${ART_IMG}/arch-01.jpg`, title: 'Site — Penny’s Bay', note: 'Lantau Island, next to Hong Kong Disneyland' },
  { src: `${ART_IMG}/arch-02.jpg`, title: 'Final render', note: 'floating glass domes on lily-pad platforms' },
  { src: `${ART_IMG}/arch-03.jpg`, title: 'Structural study', note: 'voronoi-pattern shells' },
  { src: `${ART_IMG}/arch-04.jpg`, title: 'Massing', note: 'axonometric drawing' },
  { src: `${ART_IMG}/arch-05.jpg`, title: 'Aerial view', note: 'walkway linking the domes over water' },
  { src: `${ART_IMG}/arch-06.jpg`, title: 'Program', note: 'functional zoning diagrams' },
]

function ZoomImage({ src, alt }: { src: string; alt: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Image
          src={src}
          alt={alt}
          width={1400}
          height={900}
          className="h-auto w-full cursor-zoom-in rounded-sm"
          quality={85}
        />
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="flex h-auto w-auto max-w-none items-center justify-center border-none bg-transparent p-0 ring-0 shadow-none outline-none"
      >
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <img
          src={src}
          alt={alt}
          className="rounded-md"
          style={{ width: 'auto', height: 'auto', maxWidth: '90vw', maxHeight: '85vh' }}
          draggable={false}
        />
      </DialogContent>
    </Dialog>
  )
}

function ArtSection({
  id,
  title,
  description,
  works,
  layout = 'grid',
  children,
}: {
  id: string
  title: string
  description: string
  works: Work[]
  layout?: 'grid' | 'masonry' | 'marquee'
  children?: React.ReactNode
}) {
  return (
    <motion.section
      id={id}
      className="space-y-4"
      initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-foreground text-lg font-medium">{title}</h2>
      <p className="text-muted-foreground">{description}</p>
      {works.length > 0 ? (
        layout === 'marquee' ? (
          <InfiniteSlider speed={30} speedOnHover={15} gap={28}>
            {works.map((w) => (
              <figure key={w.src} className="w-auto shrink-0">
                <Image
                  src={w.src}
                  alt={w.title}
                  width={900}
                  height={900}
                  className="h-[300px] w-auto rounded-sm object-cover"
                  quality={85}
                  draggable={false}
                />
                <figcaption className="text-muted-foreground mt-2 text-xs whitespace-nowrap">
                  {w.title}
                  {w.year ? ` · ${w.year}` : ''}
                  {w.note ? ` — ${w.note}` : ''}
                </figcaption>
              </figure>
            ))}
          </InfiniteSlider>
        ) : layout === 'masonry' ? (
          <div className="columns-2 gap-3 sm:columns-3 [&>figure]:mb-3">
            {works.map((w) => (
              <figure key={w.src} className="break-inside-avoid">
                <ZoomImage src={w.src} alt={w.title} />
                <figcaption className="text-muted-foreground mt-2 text-xs">
                  {w.title}
                  {w.year ? ` · ${w.year}` : ''}
                  {w.note ? ` — ${w.note}` : ''}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {works.map((w) => (
              <figure key={w.src}>
                <ZoomImage src={w.src} alt={w.title} />
                <figcaption className="text-muted-foreground mt-2 text-xs">
                  {w.title}
                  {w.year ? ` · ${w.year}` : ''}
                  {w.note ? ` — ${w.note}` : ''}
                </figcaption>
              </figure>
            ))}
          </div>
        )
      ) : (
        <p className="text-muted-foreground text-sm italic">
          Works coming soon.
        </p>
      )}
      {children}
    </motion.section>
  )
}

export default function ArtPage() {
  React.useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return
    // Sections mount with staggered animations; retry scrolling until found.
    let tries = 0
    const timer = setInterval(() => {
      const el = document.getElementById(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        clearInterval(timer)
      } else if (++tries > 20) {
        clearInterval(timer)
      }
    }, 100)
    return () => clearInterval(timer)
  }, [])

  return (
    <main className="space-y-16">
      <div className="space-y-8">
        <Link
          href="/"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="text-foreground text-xl font-semibold">
            Art & Design
          </h1>
          <p className="text-muted-foreground mt-3 max-w-2xl">
            I trained as an art student in high school — years of drawing and
            painting before anything else. Photography taught me to watch
            light; experimental film, to work with time and motion; and for a
            year in university I was absorbed in architecture — first at a
            summer camp at the University of Hong Kong, then at Tongji
            University&apos;s Digital Future program, where I studied the
            relationship between architecture and music. Somewhere along the
            way, I started asking how sensory experience is composed across
            modalities. These questions still sit underneath the work I do
            today.
          </p>
        </div>
      </div>

      <ArtSection
        id="drawings"
        title="Drawings & Paintings"
        description="Works from my years as an art student in high school."
        works={DRAWINGS}
        layout="marquee"
      />

      <ArtSection
        id="photography"
        title="Photography"
        description="Selected photographs."
        works={PHOTOGRAPHY}
        layout="masonry"
      >
        <InfiniteSlider speed={40} gap={16}>
          {PHOTOGRAPHY.map((w) => (
            <Image
              key={w.src}
              src={w.src}
              alt={w.title}
              width={900}
              height={900}
              className="h-24 w-auto rounded-sm object-cover opacity-80 transition-opacity hover:opacity-100"
              quality={80}
              draggable={false}
            />
          ))}
        </InfiniteSlider>
      </ArtSection>

      <motion.section
        id="films"
        className="space-y-4"
        initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="text-foreground text-lg font-medium">
          Experimental Film
        </h2>
        <p className="text-muted-foreground">
          Moving-image experiments — time, motion, and montage as material.
        </p>
        {FILMS.length > 0 ? (
          <div className="space-y-10">
            {FILMS.map((f, i) => (
              <div
                key={f.src}
                className="flex flex-col gap-4 border-b border-dashed pb-10 sm:flex-row"
              >
                <video
                  src={f.src}
                  controls
                  loop
                  muted
                  playsInline
                  className="h-auto w-full rounded-sm sm:w-[55%] sm:shrink-0"
                />
                <div className="space-y-2">
                  <div className="text-muted-foreground text-xs tracking-widest uppercase">
                    No. {String(i + 1).padStart(2, '0')}
                    {f.duration ? ` · ${f.duration}` : ''}
                  </div>
                  <h3 className="text-foreground text-lg font-medium">
                    {f.title}
                  </h3>
                  {f.note ? (
                    <p className="text-muted-foreground text-sm">{f.note}</p>
                  ) : null}
                  {f.desc ? (
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {f.desc}
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm italic">
            Works coming soon.
          </p>
        )}
      </motion.section>

      <ArtSection
        id="architecture"
        title="Architecture & Design"
        description="University of Hong Kong architecture summer camp, and Tongji University's Digital Future summer program — exploring the relationship between architecture and music."
        works={ARCHITECTURE}
        layout="masonry"
      />
    </main>
  )
}
