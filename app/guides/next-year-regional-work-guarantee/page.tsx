import type { Metadata } from 'next';
import GuideArticle, { B, Callout, Ext, GuideSection, In, SimpleTable } from '@/components/GuideArticle';
import Infographic from '@/components/Infographic';

const PATH = '/guides/next-year-regional-work-guarantee';
const TITLE = 'Next Year Regional Work Guarantee: 2nd and 3rd Working Holiday Visa Changes';
const DESC =
  'Registration for second and third working holiday visas opened on 1 December 2026 in ImmiAccount (AUD 25, random selection). From 1 March 2027 you need an invitation, and the second visa needs 120 days of specified work.';

const HA_NEWS = 'https://immi.homeaffairs.gov.au/what-we-do/whm-program/latest-news';
const HA_ARTICLE = 'https://immi.homeaffairs.gov.au/news-media/archive/article?itemId=1464';
const HA_REG =
  'https://immi.homeaffairs.gov.au/what-we-do/whm-program/latest-news/new-registration-and-invitation-process-for-second-and-third-whms';
const HA_CHANGES =
  'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/changes-to-whm-visa-application-rules-subclasses-417-462';
const IMMIACCOUNT = 'https://online.immi.gov.au/ola/app';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { images: ['/opengraph-image'], url: PATH, title: TITLE, description: DESC, type: 'article' },
  authors: [{ name: 'Borja Pérez', url: 'https://www.auincometax.com/about' }],
};

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      title="The Next Year Regional Work Guarantee explained"
      headline={TITLE}
      description={DESC}
      badge="Guide · Working holiday"
      subtitle="Registration opened on 1 December 2026. From 1 March 2027 second and third working holiday visas (subclasses 417 and 462) need an invitation, and the second visa needs 120 days of specified work. How to register, the selection dates and what the 28 February 2027 deadline means."
      updated="December 2026"
      quick="Registration opened on 1 December 2026. You register in ImmiAccount, choose one of four forms (second or third, 417 or 462) and pay a non-refundable AUD 25 fee. Selection is random; the first rounds are on 18 January and 15 February 2027, and an invitation (your Next Year Regional Work Guarantee) gives you 12 months from the date it is issued to apply, starting no earlier than 1 March 2027. If you finish your specified work and lodge a valid application by 23:59 AEDT on 28 February 2027, you can still apply directly without registering. UK passport holders are exempt."
      calculator={
        <>
          Enter your dates in the <In href="/88-days-calculator#transition-check">88 or 120 days check</In> to see which rule applies to you.
        </>
      }
      keyFacts={[
        'Registration opened 1 December 2026 in ImmiAccount and closes 30 June 2027. The fee is AUD 25, non-refundable.',
        'Selection is random and automated, in monthly rounds per category. The first rounds are 18 January and 15 February 2027.',
        'Until 28 February 2027 you can still apply directly, if your specified work is complete and you lodge a valid application by that date.',
        'From 1 March 2027 second and third visa applicants (subclasses 417 and 462) need an invitation, except UK passport holders.',
        'Places in 2026-27: up to 45,000 second visas and 25,000 third visas, across subclasses 417 and 462 combined.',
        'Second visa specified work rises from 88 to 120 days from 1 March 2027; eligible work done before then counts. The third visa requirement does not change.',
      ]}
      source={{ href: HA_REG, label: 'Home Affairs, New registration and invitation process for second and third WHMs (updated 27 November 2026)' }}
      faqs={[
        {
          q: 'What is the Next Year Regional Work Guarantee?',
          a: 'It is the invitation you will need, from 1 March 2027, to apply for a second or third Working Holiday Maker visa. You register your interest and, if invited, you can apply. UK passport holders are exempt.',
        },
        {
          q: 'When can I register?',
          a: 'Now. Registrations opened on 1 December 2026 and close on 30 June 2027. You register in ImmiAccount, choose the form for your subclass (417 or 462) and stage (second or third), and pay the AUD 25 fee. You can register inside or outside Australia, before or after finishing your specified work.',
        },
        {
          q: 'How much does it cost to register?',
          a: 'AUD 25 per registration, paid in ImmiAccount when you submit. Home Affairs says the fee is non-refundable, even if you are not selected. A draft that is saved but not paid and submitted does not enter the selection.',
        },
        {
          q: 'How are invitations chosen?',
          a: 'At random. Home Affairs says selections are random and automated, run monthly for each of the four registration categories. The first two rounds are on 18 January and 15 February 2027; later dates will be published. If you are not picked, your registration stays in later rounds until 30 June 2027.',
        },
        {
          q: 'Can I apply for my second visa after my first visa has expired?',
          a: 'From 1 March 2027, yes, if you are invited and you completed the required specified work while you held your first visa. If your first visa expires before you finish the 120 days, you cannot complete the rest later.',
        },
        {
          q: 'Can I still apply without an invitation?',
          a: 'Yes, until 28 February 2027. Home Affairs says you can apply directly online without registering if you complete your specified work and lodge a valid visa application by 28 February 2027, and meet all other eligibility requirements.',
        },
        {
          q: 'Is the 88 days requirement changing to 120 days?',
          a: 'Yes, for the second visa. Home Affairs says that from 1 March 2027 the specified work requirement for a second Working Holiday Maker visa increases from 88 days to 120 days, and that eligible specified work completed before that date still counts. The third visa requirement is not changing.',
        },
        {
          q: 'Does it apply to the 462 visa as well as the 417?',
          a: 'Yes. Home Affairs says the registration and invitation process is for second and third Working Holiday Maker visa applications, subclasses 417 and 462. UK passport holders are exempt.',
        },
        {
          q: 'Does registering guarantee me a visa?',
          a: 'No. Home Affairs says registering does not guarantee selection, and an invitation does not guarantee a visa grant or extend your current visa. If you are not selected, you must leave Australia before your current visa expires.',
        },
        {
          q: 'Do I need to finish my regional work before I register?',
          a: 'No. Home Affairs says you can register before completing your specified work. You still need to complete it, and meet the other requirements, to be granted the visa.',
        },
        {
          q: 'Does this change how working holiday makers are taxed?',
          a: 'No. The announcement is about visas. Working holiday makers are still taxed at 15% on the first $45,000 if their employer is registered.',
        },
      ]}
      related={[
        { href: '/88-days-calculator#transition-check', label: '88 vs 120 days check' },
        { href: '/working-holiday-maker', label: 'Working holiday tax calculator' },
        { href: '/guides/departing-australia-super-dasp', label: 'Claim your super when you leave (DASP)' },
        { href: '/guides/how-88-days-are-counted', label: 'How the 88 days are counted' },
        { href: '/guides/third-working-holiday-visa-179-days', label: 'Third visa: the 179 days' },
        { href: '/guides/specified-work-evidence', label: 'Evidence for your 88 days' },
      ]}
      disclaimer={
        <p>
          This guide is general information based on the Minister for Home Affairs&rsquo; media release of 17 November
          2026 and the Home Affairs news article published the same day, and its page on the changes to the application rules (updated 18 December 2026, checked 22 December 2026). It is not migration, tax or legal advice. Many details
          have not been published and the rules may change. Check{' '}
          <Ext href={HA_ARTICLE}>Home Affairs</Ext> or ask a registered migration agent before you make decisions. See our{' '}
          <a href="/methodology" className="text-blue-500 hover:underline">methodology</a> and{' '}
          <a href="/tax-disclaimer" className="text-blue-500 hover:underline">full disclaimer</a>.
        </p>
      }
    >
      <GuideSection title="What was announced">
        <p>
          On 17 November 2026 the Minister for Home Affairs announced a new process for second and third Working Holiday
          Maker visas. From <B>1 March 2027</B>, people seeking a second or third visa will need to hold a{' '}
          <B>Next Year Regional Work Guarantee</B>. In practice that means registering your interest and then being
          invited to apply. UK passport holders are exempt.
        </p>
        <p>
          The Department of Home Affairs published the same process on its{' '}
          <Ext href={HA_NEWS}>Working Holiday Maker news page</Ext> on 17 November 2026: from 1 March 2027 applicants
          &ldquo;will need to be invited to apply&rdquo;, and the invitation provides the guarantee, provided they meet
          all eligibility requirements, including completing their specified work.
        </p>
        <Callout>
          The legislative changes started on 28 November 2026 and registrations opened on 1 December 2026. Home Affairs
          says selections are random and automated, and that the invitation itself is the guarantee: no separate
          document is issued.
        </Callout>
      </GuideSection>

      <GuideSection title="Key dates">
        <SimpleTable
          head={['Date', 'What happens']}
          rows={[
            ['28 November 2026', 'The legislative changes start'],
            ['1 December 2026', 'Registrations open in ImmiAccount'],
            ['Monday 18 January 2027', 'First invitation round'],
            ['Monday 15 February 2027', 'Second invitation round (later monthly dates to be confirmed)'],
            ['28 February 2027, 23:59 AEDT', 'Last moment to apply directly: specified work completed and a valid application lodged'],
            ['1 March 2027', 'Invitations needed (except UK passport holders); second visa work rises from 88 to 120 days; invited people can start applying'],
            ['30 June 2027', 'Registrations close and expire; register again from 1 July 2027 if not selected'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Source: <Ext href={HA_REG}>Home Affairs registration and invitation page</Ext> (updated 27 November 2026,
          checked 1 December 2026). An invitation gives you 12 months from the date it is issued to lodge your visa
          application, even if it is issued in January or February and you can only apply from 1 March 2027.
        </p>
      </GuideSection>

      <GuideSection title="The 28 February 2027 deadline: both steps count">
        <p>
          The transition rule has two parts. Home Affairs says you can apply directly online, without registering or
          receiving an invitation, if you <B>complete your specified work</B> (88 days for a second visa, 179 for a third)
          and <B>lodge a valid visa application by 23:59 AEDT on 28 February 2027</B>. Finishing the work is not enough
          on its own: the application has to be lodged by that date too. The deadline is Canberra time, so check the time
          difference if you are overseas. Applications lodged by then are assessed under the old rules, even if they are
          decided later.
        </p>
        <p>
          If you are close to finishing, run the{' '}
          <In href="/88-days-calculator#transition-check">88 vs 120 days check</In>: enter the days you have, your weekly
          hours and the date you plan to lodge, and it estimates whether you make the cutoff. Then keep your evidence ready (see{' '}
          <In href="/guides/specified-work-evidence">evidence for your 88 days</In>), so you are not caught a few days
          short after the date has passed.
        </p>
      </GuideSection>

      <GuideSection title="What changes for the second visa: 120 days">
        <p>
          Today a second visa generally needs 88 days of specified work, which our guide on{' '}
          <In href="/guides/how-88-days-are-counted">how the 88 days are counted</In> explains. Home Affairs says that
          from <B>1 March 2027</B> the requirement for a second Working Holiday Maker visa increases from{' '}
          <B>88 days to 120 days</B>, and that eligible specified work completed before that date continues to count
          towards it (<Ext href={HA_ARTICLE}>Home Affairs, 17 November 2026</Ext>). Home Affairs gives the example of
          someone with 88 days already done: they need <B>32 more days</B> to reach 120.
        </p>
        <p>
          The days must be completed while you hold your first visa. If your first visa expires before you reach 120
          days, you cannot finish the rest afterwards. If you are invited and did complete the work in time, you can
          still apply after your first visa has expired.
        </p>
        <p>
          The Minister&rsquo;s media release described the same change as &ldquo;three months to four months&rdquo;; the
          Department gives both: three months (88 days) to four months (120 days). Its{' '}
          <Ext href={HA_CHANGES}>page on the changes</Ext> (updated 18 December 2026) says the 120 days are eligible{' '}
          <B>calendar days</B>, not a count of shifts, and that part-time or irregular work may take longer to get there.
          The current rule also says you cannot finish the 88 days in less than three calendar months; Home Affairs has
          not spelled out the equivalent for the 120 days, so we would plan for four.
        </p>
      </GuideSection>

      <Infographic
        file="working-holiday-australia-88-vs-120-days-2027"
        alt="Working holiday visa timeline: registration opened on 1 December 2026, first invitation round in mid-January 2027, last day to apply with 88 days on 28 February 2027, and 120 days plus an invitation from 1 March 2027. Working holiday tax is 15% up to $45,000: earn $30,000 and keep $25,500."
        caption="88 or 120 days for a second working holiday visa, and what you keep after tax in 2026–27."
      />

      <GuideSection title="What changes for the third visa">
        <p>
          The third visa still needs six months of specified work, as explained in{' '}
          <In href="/guides/third-working-holiday-visa-179-days">third visa: the 179 days</In>. From 1 March 2027 you will
          also need an invitation. Home Affairs says the third visa requirement is not changing. The Minister says there
          will be 25,000 third visa places in 2026-27, up from the 5,000 floated in September.
        </p>
      </GuideSection>

      <GuideSection title="Places, and who is excepted">
        <p>
          Home Affairs sets a maximum of <B>45,000 second visa</B> and <B>25,000 third visa</B> grants for 2026-27, across{' '}
          <B>subclasses 417 and 462 combined</B>. UK passport holders are exempt from both the registration process and
          the specified work requirements for second and third visas, and can keep applying directly. Our guide on{' '}
          <In href="/guides/uk-working-holiday-specified-work-exemption">UK citizens and specified work</In> covers the
          current position.
        </p>
      </GuideSection>

      <GuideSection title="How to register in ImmiAccount">
        <ol className="list-decimal pl-5 space-y-2">
          <li>Log in to <Ext href={IMMIACCOUNT}>ImmiAccount</Ext> (or create an account) and complete multi-factor authentication.</li>
          <li>Select <B>New application</B>, then the <B>Visa pre-application registration</B> menu.</li>
          <li>
            Choose the form that matches the visa you will apply for: second 417, third 417, second 462 or third 462. It
            depends on the visa, not your passport country. Do not pick the first 462 visa form.
          </li>
          <li>Enter your passport, contact and previous visa details, including the Visa Grant Number of your current WHM visa.</li>
          <li>Make the declarations, pay the <B>AUD 25</B> fee and submit. Check that the status shows &ldquo;Received&rdquo;.</li>
        </ol>
        <Callout>
          Submit only one registration per category in the program year: Home Affairs says multiple registrations in the
          same category invalidate all of them. Your date of birth and Visa Grant Number must match your later visa
          application, or you will not be able to lodge it.
        </Callout>
        <p>
          Registering does not extend your current visa or give you work rights. If you are not selected and have no other
          visa, you must leave Australia before your visa expires; you can still be invited after leaving and apply from
          overseas. Be wary of anyone selling a guaranteed place: selection is random and done by Home Affairs.
        </p>
        <p className="text-xs text-slate-400">
          Not yet published as of 1 December 2026: how many invitations each round will issue, how places are shared
          between subclasses and countries, and the round dates after February 2027.
        </p>
      </GuideSection>

      <GuideSection title="What you can do now">
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <B>Check your dates.</B> Work out whether you can finish your specified work and lodge by 28 February 2027.
          </li>
          <li>
            <B>Keep your evidence.</B> Payslips, contracts and bank records help whichever process applies to you.
          </li>
          <li>
            <B>Register now</B> if you will apply on or after 1 March 2027. Registering before the 18 January round gives
            you the most chances, and you can register before finishing your specified work.
          </li>
          <li>
            <B>Watch your current visa expiry.</B> Registering or being invited does not extend your current visa, and
            Home Affairs says that if you are not selected you must leave Australia before it expires.
          </li>
        </ol>
        <p className="text-xs text-slate-400">These steps are general suggestions, not advice for your situation.</p>
      </GuideSection>

      <GuideSection title="Does any of this change your tax?">
        <p>
          No. Working holiday makers are still taxed at 15% on the first $45,000 when their employer is registered,
          with no tax-free threshold. See <In href="/guides/working-holiday-maker-tax">working holiday maker tax</In> or
          estimate your pay with the <In href="/working-holiday-maker">working holiday tax calculator</In>.
        </p>
        <p>
          Starting a new job for your specified work? Give your employer your tax file number on day one: the ATO&rsquo;s
          working holiday schedule says 45% is withheld when no TFN is provided. See{' '}
          <In href="/guides/backpacker-tfn-working-holiday">how to get a TFN on a working holiday visa</In>. If you plan a
          long stint with one employer, check <In href="/guides/working-holiday-6-month-employer-limit">the 6-month limit
          with one employer</In>; plant and animal cultivation work is exempt anywhere in Australia.
        </p>
        <p>
          Not selected, or leaving before you can apply? Your super does not follow you automatically: see{' '}
          <In href="/guides/departing-australia-super-dasp">how to claim it as a DASP</In>. If you want the tax return,
          the super claim and the exit steps in one plan, there is the paid{' '}
          <In href="/leaving-australia-money-kit">Leaving Australia Money Kit</In>.
        </p>
      </GuideSection>
    </GuideArticle>
  );
}
