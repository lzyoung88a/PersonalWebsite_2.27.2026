'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import { motion } from 'motion/react'
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from '@/components/ui/dialog'
import { PROJECTS, HIGHLIGHTED_AUTHORS } from '../../data'
import { AdaptiveLoopDiagram } from '@/components/ui/adaptive-loop-diagram'
import { CLTaxonomyDiagram } from '@/components/ui/cl-taxonomy-diagram'
import { MappingDiagram } from '@/components/ui/mapping-diagram'

const IMG = '/img/projects/mind-adaptive-space'

function Figure({
  src,
  alt,
  caption,
  priority = false,
  className = '',
}: {
  src: string
  alt: string
  caption: string
  priority?: boolean
  className?: string
}) {
  return (
    <figure className={className}>
      <Dialog>
        <DialogTrigger asChild>
          <Image
            src={src}
            alt={alt}
            width={1400}
            height={900}
            className="h-auto w-full cursor-zoom-in rounded-sm"
            priority={priority}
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
            style={{
              width: 'auto',
              height: 'auto',
              maxWidth: '90vw',
              maxHeight: '85vh',
            }}
            draggable={false}
          />
        </DialogContent>
      </Dialog>
      <figcaption className="text-muted-foreground mt-2 text-xs">
        {caption}
      </figcaption>
    </figure>
  )
}

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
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
      {children}
    </motion.section>
  )
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-muted-foreground">{children}</p>
}

/** Bold key term inside a muted paragraph — brings it back to foreground color. */
function B({ children }: { children: React.ReactNode }) {
  return <strong className="text-foreground font-medium">{children}</strong>
}

/** Numbered step for method-style content. */
function Step({
  n,
  title,
  children,
}: {
  n: number
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex gap-3">
      <span className="ring-border text-foreground flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium ring-1">
        {n}
      </span>
      <div className="space-y-1">
        <p className="text-foreground font-medium">{title}</p>
        <p className="text-muted-foreground">{children}</p>
      </div>
    </div>
  )
}

export default function ProjectDetail() {
  const project = PROJECTS.find((p) => p.id === 'liu2026doki')

  if (!project) {
    return (
      <main className="space-y-8">
        <h1 className="text-foreground text-xl font-semibold">
          Project Not Found
        </h1>
        <Link href="/" className="text-foreground underline">
          Back to Projects
        </Link>
      </main>
    )
  }

  const orderedLinks = [
    { label: 'Video', url: project.links?.video },
    { label: 'Paper', url: project.links?.paper },
    { label: 'Conference', url: project.links?.['HCII 2025'] },
  ].filter((l) => !!l.url) as { label: string; url: string }[]

  return (
    <main className="space-y-16">
      <div className="space-y-8">
        <Link
          href="/"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-foreground text-xl font-semibold">
              {project.title}
            </h1>
            <p className="text-muted-foreground mt-1 text-sm">
              {project.authors.map((author, index) => (
                <React.Fragment key={index}>
                  {author === 'Zhengyang Li' ? (
                    <span className="font-semibold">Zhengyang Li*</span>
                  ) : HIGHLIGHTED_AUTHORS.includes(author) ? (
                    <span className="font-medium">{author}</span>
                  ) : (
                    author
                  )}
                  {index < project.authors.length - 1 && ', '}
                </React.Fragment>
              ))}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {orderedLinks.map((l) => (
              <a
                key={l.label}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ring-border hover:bg-accent hover:text-accent-foreground inline-flex items-center rounded-full px-2.5 py-1 text-xs ring-1 shadow-sm transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <Section id="vision" title="Research Vision">
        <P>
          My broader research interest is <B>using data efficiently to model
          human intent</B> — so that systems can better understand people, and
          ultimately collaborate with them bidirectionally, augmenting human
          capability. This project is an early step: using brain signals as a
          channel through which a space can understand — and respond to — its
          occupant.
        </P>
      </Section>

      <Section id="motivation" title="Motivation: Why This Project">
        <P>
          This project began with a simple observation: my study efficiency
          shifts dramatically with the space I am in. Sometimes I work best in
          a library or a café, where a moderate level of ambient distraction
          keeps me engaged; other times I crave a sealed, disturbance-free room
          where I can fully focus.
        </P>
        <P>
          That led me to a question: could a virtual space become a{' '}
          <B>responsive medium</B> — one that senses the user&apos;s cognitive
          load in real time and adapts itself accordingly?
        </P>
        <Figure
          src={`${IMG}/intro-comic.png`}
          alt="Storyboard of the motivation"
          caption="A familiar dilemma: the buzz of a coffee shop or the silence of an empty room — and the thought that a VR space could adjust to the user's condition."
          priority
        />
      </Section>

      <Section id="openness" title="From Experience to a Variable: Openness">
        <P>
          But &quot;adapting itself&quot; could mean almost anything — light,
          sound, and temperature are all candidate variables. So I went back to
          the original experience: what is actually changing between these
          spaces? My answer:{' '}
          <B>the amount of external information entering perception</B>. A café
          constantly streams stimuli in; an empty room offers almost none.
        </P>
        <P>
          Following this thread one step further — which spatial property
          controls how much external information gets in? — the search
          converges on a single concept: <B>openness</B>.
        </P>
        <Figure
          src={`${IMG}/cl-rooms.png`}
          alt="Rooms that increase or reduce cognitive load"
          caption="Dense, cluttered spaces push load up; sparse, open spaces bring it down. What changes is the inflow of external information."
        />
      </Section>

      <Section id="theory" title="Theoretical Anchor: Extraneous Cognitive Load">
        <P>
          <a
            className="text-foreground underline"
            href="https://doi.org/10.1207/s15516709cog1202_4"
            target="_blank"
            rel="noopener noreferrer"
          >
            Cognitive Load Theory
          </a>{' '}
          offers a precise counterpart to openness:{' '}
          <a
            className="text-foreground underline"
            href="https://doi.org/10.1007/s10648-019-09465-5"
            target="_blank"
            rel="noopener noreferrer"
          >
            extraneous cognitive load
          </a>{' '}
          — the portion of load that is not inherent to the task itself, but
          imposed by the environment. An open space — tall, bright,
          unobstructed, sparsely furnished — presents a simple visual field
          with few competing stimuli, and therefore a low extraneous load; a
          closed, partitioned, cluttered space does the opposite.{' '}
          <B>A moderate load is optimal</B>; both excess and deficit hurt
          performance.
        </P>
        <figure>
          <CLTaxonomyDiagram />
          <figcaption className="text-muted-foreground mt-2 text-xs">
            Cognitive load decomposes into intrinsic load (from the task) and
            extraneous load (imposed by the environment).
          </figcaption>
        </figure>
      </Section>

      <Section id="variables" title="Operationalizing Openness">
        <P>
          To make openness something a system can control, I decomposed it into
          four operable spatial variables: <B>ceiling height</B>,{' '}
          <B>number of partitions</B>, <B>window size</B>, and the{' '}
          <B>furniture-to-space ratio</B>. The open pole — high ceilings, wide
          windows, few partitions, little furniture — forms a visually simple
          room; the closed pole forms a complex, cluttered one.
        </P>
        <Figure
          src={`${IMG}/four-variables-icons.png`}
          alt="The four spatial variables"
          caption="The four operable spatial variables: wall height, window size, number of partitions, and furniture proportion."
        />
      </Section>

      <Section id="system" title="The Closed-Loop System">
        <P>
          With the four variables defined, the remaining challenge is to close
          the loop: sense the user, estimate their state, map that state to
          spatial parameters, and re-render — continuously.
        </P>
        <Figure
          src={`${IMG}/pipeline.png`}
          alt="Research pipeline overview"
          caption="The full pipeline: EEG acquisition → cognitive-load calculation → adaptive space construction → application in VR."
        />

        <h3 className="text-foreground pt-4 font-medium">
          Space as a Function — Grasshopper × Unity
        </h3>
        <P>
          Using Grasshopper parametric modeling with Unity real-time rendering,
          ceiling height, partitions, windows, and furniture ratio become four
          numerically driven parameters. Space shifts from something designed
          once to something <B>generated by a function</B> — and can therefore
          be re-generated at any moment.
        </P>
        <Figure
          src={`${IMG}/gh-nodes.png`}
          alt="Grasshopper parametric definition"
          caption="The Grasshopper definition driving the space: parameter input, partition quantity, spatial framework, wall &amp; window height, and furniture proportion."
        />

        <h3 className="text-foreground pt-4 font-medium">
          Sensing — Muse 2 EEG
        </h3>
        <P>
          The system still needs to know when to change, and in which
          direction. A Muse 2 EEG headband streams the user&apos;s brain
          activity, from which cognitive load is estimated{' '}
          <B>in real time</B>.
        </P>
        <Figure
          src={`${IMG}/devices.png`}
          alt="Experimental devices: Muse 2 EEG and Quest 2"
          caption="The sensing and display stack: a Muse 2 EEG headband for brain signals, and a Quest 2 with controllers for the immersive space."
        />

        <h3 className="text-foreground pt-4 font-medium">
          Mapping — Bidirectional Regulation
        </h3>
        <P>
          The mapping logic is bidirectional, because human performance follows
          an{' '}
          <a
            className="text-foreground underline"
            href="https://en.wikipedia.org/wiki/Yerkes%E2%80%93Dodson_law"
            target="_blank"
            rel="noopener noreferrer"
          >
            inverted-U curve
          </a>
          . When load runs too high, the space opens up — taller, brighter,
          less cluttered — to lower the external load; when arousal is
          insufficient, it grows richer and more enclosed to raise it — keeping
          the user in the <B>moderate zone</B> rather than at either extreme.
        </P>
        <figure>
          <MappingDiagram />
          <figcaption className="text-muted-foreground mt-2 text-xs">
            The bidirectional mapping: when the estimated load sits above the
            moderate zone, the space shifts toward higher openness — simpler,
            brighter; when it drops below, toward lower openness — richer,
            more enclosed; within the zone, it holds. Adjustments are
            rate-limited.
          </figcaption>
        </figure>
      </Section>

      <Section id="update" title="September 2026 Update: A Revised Pipeline">
        <P>
          In September 2026, I revisited both the cognitive-load pipeline and
          the study design, and rebuilt them around a stricter methodology.
        </P>

        <h3 className="text-foreground pt-2 font-medium">
          The revised CL pipeline
        </h3>
        <div className="space-y-4">
          <Step n={1} title="Calibrate — one-time, per participant">
            An <B>N-back task</B> (0/1/2-back) induces three known load levels.
            Only EEG features that vary monotonically with the induced load —
            primarily the <B>frontal θ/α ratio</B> — are kept. This step
            validates the metric and sets each participant&apos;s moderate zone.
          </Step>
          <Step n={2} title="Clean and normalize">
            Signals are band-pass filtered, cleaned with EOG regression and
            artifact subspace reconstruction, then normalized to the
            participant&apos;s resting baseline. The old element-wise summation
            is dropped entirely.
          </Step>
          <Step n={3} title="Compare against the zone — then adapt">
            The smoothed load index is compared directly with the calibrated
            zone: <B>above the zone → higher openness</B> (taller, brighter,
            less cluttered); <B>below it → lower openness</B> (richer, more
            enclosed). Adjustments are rate-limited so transitions never
            startle.
          </Step>
        </div>
        <figure>
          <AdaptiveLoopDiagram />
          <figcaption className="text-muted-foreground mt-2 text-xs">
            The revised closed loop: a one-time N-back calibration validates
            the load metric and sets the individual baseline; then Sense →
            Estimate → Map → Re-render runs continuously, nudging the space
            toward higher or lower openness around the user&apos;s moderate
            zone.
          </figcaption>
        </figure>

        <h3 className="text-foreground pt-2 font-medium">
          The revised experiment
        </h3>
        <div className="space-y-4">
          <Step n={1} title="Design — three within-subject conditions">
            <B>Adaptive</B>, <B>static</B>, and <B>yoked</B> (replaying another
            user&apos;s adaptation trace), Latin-square counterbalanced. The
            yoked control isolates adaptation itself from mere spatial variety.
          </Step>
          <Step n={2} title="Measure — triangulated evidence">
            EEG (θ/α), memory-task performance, and{' '}
            <a
              className="text-foreground underline"
              href="https://en.wikipedia.org/wiki/NASA-TLX"
              target="_blank"
              rel="noopener noreferrer"
            >
              NASA-TLX
            </a>{' '}
            /{' '}
            <a
              className="text-foreground underline"
              href="https://doi.org/10.1207/S15326985EP3801_8"
              target="_blank"
              rel="noopener noreferrer"
            >
              Paas
            </a>{' '}
            subjective ratings.
          </Step>
          <Step n={3} title="Sample — sized by power analysis">
            24–30 participants.
          </Step>
        </div>

        <h3 className="text-foreground pt-2 font-medium">
          Reflection: beyond openness
        </h3>
        <P>
          Does openness generalize? Partly. It is one channel of a broader
          construct — <B>the rate of external information reaching perception</B>
          , across all modalities. Ambient noise is the same quantity in the
          auditory channel; lighting, crowding, and social density are others.
          Even stimulus count is only a proxy: a meaningful stimulus — an
          overheard conversation — captures attention far more than equally
          loud white noise. This is exactly where a closed loop earns its keep:
          optimal stimulation varies between individuals and moments, so no
          fixed space-to-load mapping can exist. The system need not be right a
          priori — it must be <B>correctable</B>. My next step is to extend the
          loop to a second channel, most likely the auditory one, and study
          cross-modal interaction.
        </P>
      </Section>

      <Section id="deployment" title="Deployment — Running Live on Quest 2">
        <P>
          The full loop — sensing, estimation, mapping, re-rendering — runs
          live on a Quest 2, making the system a genuinely wearable platform
          rather than a desktop demo.
        </P>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Figure
            src={`${IMG}/vr-low-load.png`}
            alt="VR platform in a low-load state"
            caption="Low concentration: the system raises external load with a richer, more complex space."
          />
          <Figure
            src={`${IMG}/vr-high-load.png`}
            alt="VR platform in a high-load state"
            caption="High cognitive load: the space pares itself down to a simpler, calmer room."
          />
        </div>
      </Section>

      <Section id="testing" title="Testing & Data Collection">
        <P>
          To collect data, I ran a within-subject study: 10 participants, 4
          spatial conditions — one per variable — with EEG recorded throughout,
          so cognitive load could be estimated and compared across spaces.
        </P>
        <Figure
          src={`${IMG}/four-variables.png`}
          alt="User study process across the four conditions"
          caption="Study protocol: five minutes per room, one variable manipulated at a time, with memorization tasks inside each space."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Figure
            src={`${IMG}/test-env.png`}
            alt="Test environment with EEG and VR recording"
            caption="The test environment: VR view, EEG stream, and participant behavior recorded simultaneously."
          />
          <Figure
            src={`${IMG}/interaction.png`}
            alt="Interaction inside the VR task"
            caption="Inside the task: viewing, rotating, and organizing objects in the virtual space."
          />
        </div>
        <Figure
          src={`${IMG}/testees.png`}
          alt="The ten study participants"
          caption="Ten participants took part in the within-subject study."
        />
        <Figure
          src={`${IMG}/eeg-samples.png`}
          alt="EEG data samples annotated with behavior"
          caption="EEG samples aligned with observed behavior — adjusting viewing angle, shuttling between partitions, leaning toward windows — showing how load tracks spatial experience."
        />
        <P>
          The collected EEG and the estimated load show how cognitive load
          tracks spatial experience across the four conditions — the empirical
          basis for the closed loop between brain and space.
        </P>
      </Section>

      <Section id="closing" title="Takeaway">
        <P>
          Mind-Adaptive Space treats space not as a static container but as a{' '}
          <B>responsive medium that evolves with cognition</B> — a step toward
          brain-responsive environments as a design paradigm for immersive
          learning and cognitive support, and toward systems that understand
          people well enough to work with them.
        </P>
      </Section>

      <Section id="thinking" title="A question I've been thinking about lately — Nov 2026">
        <P>
          This project keeps raising a harder question: what happens when a
          system stops adapting the space around you — and starts moving{' '}
          <B>you</B> instead? When AI can actuate human muscles on its own,
          what happens to the sense of agency — and could a negotiable,
          personified agent turn lost self-agency into shared agency? I wrote
          up where my thinking is so far{' '}
          <Link
            href="/blog/negotiated-embodiment"
            className="text-foreground underline"
          >
            here
          </Link>
          .
        </P>
      </Section>
    </main>
  )
}
