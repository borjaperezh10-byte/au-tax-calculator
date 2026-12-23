import type { Metadata } from 'next';
import GuideArticle, { B, Callout, Ext, GuideSection, In, SimpleTable } from '@/components/GuideArticle';

const PATH = '/guides/lodge-tax-return-before-leaving-australia';
const TITLE = 'Leaving Australia? How to Lodge Your Tax Return Before You Go (2026-27)';
const DESC =
  'Leaving Australia before 30 June? You may be able to lodge your tax return early on paper. Who qualifies, who must wait until July, how long it takes and what to sort out before you fly.';

const ATO_EARLY =
  'https://www.ato.gov.au/individuals-and-families/your-tax-return/how-to-lodge-your-tax-return/lodge-your-tax-return-before-leaving-australia';
const ATO_TFT_LEAVING =
  'https://www.ato.gov.au/individuals-and-families/coming-to-australia-or-going-overseas/living-overseas-and-becoming-a-foreign-tax-resident';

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
      title="Lodging your tax return before you leave Australia"
      headline={TITLE}
      description={DESC}
      badge="Guide · Leaving Australia"
      subtitle="Normally you lodge after 30 June. If you are leaving Australia for good, the ATO may let you lodge early. Here is who can, who has to wait, and what to set up before you fly."
      updated="November 2026"
      quick="If you leave Australia permanently before 30 June and will not earn any more Australian income (other than interest, dividends and royalties), the ATO may accept your tax return early. Early returns are lodged on the paper form and take about 50 business days to process. You must wait for the normal period, 1 July to 31 October, if you are not leaving permanently, will keep earning Australian income, or have a HELP, AASL or VET Student Loan debt."
      calculator={
        <>
          Enter your income for the year in the <In href="/working-holiday-maker">working holiday tax calculator</In> and compare it with the tax withheld from your pay.
        </>
      }
      keyFacts={[
        'Early lodgement is for people leaving Australia permanently before 30 June, with no further Australian-sourced income except interest, dividends and royalties.',
        'It is done on the paper tax return form. The ATO says processing takes 50 business days, about ten weeks.',
        'A HELP, AASL or VET Student Loan debt means you must wait for the normal lodgement period (1 July to 31 October).',
        'Payslips are not enough: you need final income statements from your employers.',
        'Lodging a tax return does not release your super. That is a separate DASP claim.',
      ]}
      source={{ href: ATO_EARLY, label: 'ATO, Lodge your tax return before leaving Australia (updated 15 June 2026)' }}
      faqs={[
        {
          q: 'Can I lodge my 2026-27 tax return before 30 June 2027 if I leave Australia in December 2026?',
          a: 'You may be able to. The ATO accepts early returns from people leaving Australia permanently before the end of the income year who will not receive further Australian-sourced income other than interest, dividends and royalties. If you have a HELP, AASL or VET Student Loan debt, you must wait until 1 July.',
        },
        {
          q: 'How long does an early tax return take to process?',
          a: 'The ATO says processing for early lodgements is 50 business days. Early returns are lodged on the paper form and the notice of assessment is posted to the address you write on the return.',
        },
        {
          q: 'Can I lodge my tax return online from overseas?',
          a: 'The ATO says you can lodge with myTax from overseas if the ATO is linked to your myGov account, you have myGov sign-in options you can use from overseas, and you have an Australian bank account to receive any refund. Its early lodgement page does not say whether myTax can be used before 30 June, so plan on the paper form for an early return.',
        },
        {
          q: 'Does lodging my tax return get my super back?',
          a: 'No. Super is claimed separately with a departing Australia superannuation payment (DASP) application once you have left Australia and your visa has ended. The DASP is not part of your tax return.',
        },
        {
          q: 'Will a working holiday maker get a refund?',
          a: 'Often not much. Working holiday makers are taxed at 15% from the first dollar up to $45,000, which is the same rate a registered employer withholds, so the tax withheld usually matches the tax due. A refund is more likely if tax was withheld at a higher rate, for example by an employer that was not registered for working holiday makers, or if you have deductions.',
        },
      ]}
      related={[
        { href: '/guides/departing-australia-super-dasp', label: 'Claiming your super when you leave (DASP)' },
        { href: '/guides/working-holiday-tax-residency', label: 'Tax residency for working holiday makers' },
        { href: '/guides/working-holiday-maker-tax', label: 'Working holiday maker tax' },
        { href: '/guides/tax-return-deadline-and-refunds', label: 'Tax return deadline and refunds' },
        { href: '/leaving-australia-money-kit', label: 'Leaving Australia Money Kit' },
        { href: '/working-holiday-maker', label: 'Working holiday tax calculator' },
      ]}
      disclaimer={
        <p>
          This guide is general information based on the ATO pages{' '}
          <Ext href={ATO_EARLY}>Lodge your tax return before leaving Australia</Ext> (updated 15 June 2026) and{' '}
          <Ext href={ATO_TFT_LEAVING}>Living overseas and becoming a foreign tax resident</Ext> (updated 3 June 2026),
          checked on 30 November 2026. It is not tax, migration or legal advice and does not consider your circumstances.
          Check the ATO pages or speak to a registered tax agent before you act. See our{' '}
          <a href="/tax-disclaimer" className="text-blue-500 hover:underline">full disclaimer</a>.
        </p>
      }
    >
      <GuideSection title="Who can lodge early">
        <p>
          The income year ends on 30 June, and most people lodge between 1 July and 31 October. The ATO makes an exception
          for people who leave Australia permanently <B>before</B> the end of the income year. It accepts an early return
          if you are one of these:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <B>A foreign resident for tax purposes</B> who is leaving Australia permanently and will no longer receive
            Australian-sourced income, other than interest, dividends and royalties.
          </li>
          <li>
            <B>An Australian resident for tax purposes</B> who is leaving Australia, will stop being an Australian resident
            for tax purposes, and will no longer receive Australian-sourced income, other than interest, dividends and
            royalties.
          </li>
        </ul>
        <p>
          Most working holiday makers are foreign residents for tax purposes, but it depends on your circumstances. See{' '}
          <In href="/guides/working-holiday-tax-residency">tax residency for working holiday makers</In>.
        </p>
      </GuideSection>

      <GuideSection title="Who has to wait until July">
        <p>The ATO says you must wait for the normal lodgement period, 1 July to 31 October, if any of these apply:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>You are not leaving Australia permanently.</li>
          <li>You will receive Australian-sourced income after you leave, other than interest, dividends and royalties.</li>
          <li>You have a HELP, AASL or VET Student Loan debt.</li>
        </ul>
        <Callout>
          A study loan is the condition people miss most often. Even if you are leaving for good, a HELP debt means waiting
          until 1 July. See <In href="/guides/help-loan-repayments-explained">HELP loan repayments</In>.
        </Callout>
      </GuideSection>

      <GuideSection title="How early lodgement works, step by step">
        <ol className="list-decimal pl-5 space-y-3">
          <li>
            <B>Get final income details.</B> Collect a payment summary or income statement from each employer and details
            of any other Australian income. The ATO says payslips are not enough, because they may not contain final
            payment details. If your employer reports through Single Touch Payroll, your income statement appears in
            myGov once the employer marks it as final.
          </li>
          <li>
            <B>Use the paper tax return.</B> Early returns are lodged on the paper individual tax return form, using the
            individual tax return instructions.
          </li>
          <li>
            <B>Mark the right year.</B> The ATO asks you to mark the year in bold on the front of the form. Its example: if
            you use the 2025 instructions for the 2026-27 income year, cross out the 2025 and mark the return 2026.
          </li>
          <li>
            <B>Contact the ATO about debts and earlier years.</B> Sort out any outstanding tax debts and any earlier
            returns you have not lodged. Have your tax file number ready, and your previous notice of assessment if you
            have one, to prove your identity.
          </li>
          <li>
            <B>Post it, with an address that will still work.</B> Send the return to the address on the form. Your notice
            of assessment goes to the postal address you write on the return.
          </li>
        </ol>
        <p>
          The ATO says processing for early lodgements takes <B>50 business days</B>, roughly ten weeks, so expect the
          result after you have left. You do not need to claim the low income tax offset: the ATO works it out. If you are
          in serious financial hardship, the ATO page explains how to ask for priority processing.
        </p>
      </GuideSection>

      <GuideSection title="If you were an Australian resident: a smaller tax-free threshold">
        <p>
          If you were an Australian resident for tax purposes and become a foreign resident when you leave, you only get
          part of the $18,200 tax-free threshold. The ATO formula is <B>$13,464 plus $4,736 ÷ 12 for each month you were a
          resident</B>, counting the month you left.
        </p>
        <SimpleTable
          head={['You leave in', 'Months as a resident (2026-27)', 'Tax-free threshold']}
          rows={[
            ['September 2026', '3', '$14,648'],
            ['December 2026', '6', '$15,832'],
            ['March 2027', '9', '$17,016'],
            ['June 2027', '12', '$18,200'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Worked from the formula on the ATO page{' '}
          <Ext href={ATO_TFT_LEAVING}>Living overseas and becoming a foreign tax resident</Ext> (updated 3 June 2026).
          The ATO&rsquo;s own example uses December, six months and $15,832.
        </p>
        <p>
          Example: you leave in December 2026 after earning $40,000 as a resident. The first $15,832 is tax-free, and the
          15% rate applies to the remaining $24,168, which is $3,625.20 of income tax before offsets and the Medicare
          levy. With the full-year threshold it would have been $3,270. That is why a part-year return can show less of a
          refund than people expect.
        </p>
      </GuideSection>

      <GuideSection title="Working holiday makers: will you get a refund?">
        <p>
          Working holiday makers (subclass 417 and 462) are taxed at 15% from the first dollar up to $45,000, with no
          tax-free threshold. An employer registered with the ATO for working holiday makers withholds at the same 15%, so
          the tax withheld usually matches the tax due.
        </p>
        <SimpleTable
          head={['$25,000 earned in Australia', 'Tax withheld', 'Tax due', 'Result']}
          rows={[
            ['Registered employer (15%)', '$3,750', '$3,750', 'About nil'],
            ['Employer not registered (withheld at 30%)', '$7,500', '$3,750', 'About $3,750 back'],
            ['No tax file number given (45%)', '$11,250', '$3,750', 'About $7,500 back'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Simplified: tax due uses the working holiday maker rates, before any deductions. Your income statement shows
          what was actually withheld.
        </p>
        <p>
          The ATO&rsquo;s working holiday maker page also says you may not need to lodge at all if all your income was
          working holiday wages with tax withheld and your taxable income was under $45,001, unless you want to claim
          deductions. A refund only comes back if you lodge.
        </p>
        <p>
          Estimate your own figures with the <In href="/working-holiday-maker">working holiday tax calculator</In>, and read{' '}
          <In href="/guides/working-holiday-maker-tax">working holiday maker tax</In> for the full rates.
        </p>
      </GuideSection>

      <GuideSection title="Lodging online from overseas instead">
        <p>
          If you cannot lodge early, or would rather use myTax, the ATO says you can lodge online from overseas if the ATO
          is linked to your myGov account and you have:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>myGov sign-in options you can use from overseas, and</li>
          <li>an Australian bank account you can use to receive any refund.</li>
        </ul>
        <p>
          In practice, set up a sign-in method that does not depend on an Australian phone number before you cancel your
          plan, and keep one Australian bank account open until the refund arrives.
        </p>
      </GuideSection>

      <GuideSection title="Your tax return does not include your super">
        <p>
          Lodging a tax return does not release your superannuation. Once you have left Australia and your visa has ended,
          you can claim it with a departing Australia superannuation payment. It is taxed separately and is not part of
          your return. See <In href="/guides/departing-australia-super-dasp">claiming your super when you leave</In>.
        </p>
      </GuideSection>

      <GuideSection title="Checklist before you fly">
        <ul className="list-disc pl-5 space-y-2">
          <li>Decide whether you are leaving permanently and whether any Australian income will continue.</li>
          <li>Check whether you have a HELP, AASL or VET Student Loan debt.</li>
          <li>
            Ask each employer to finalise your income statement, and keep your payslips and bank records. Your final pay
            includes any unused annual leave: see <In href="/guides/tax-on-unused-annual-leave">how it is taxed</In>.
          </li>
          <li>Write down your tax file number and keep your last notice of assessment.</li>
          <li>Set up myGov sign-in options that work overseas.</li>
          <li>Keep an Australian bank account open until any refund and your super have been paid.</li>
          <li>Choose a postal address that will still reach you for the notice of assessment.</li>
          <li>
            Keep receipts for any work expenses you claim. From 2026-27 every work-related claim needs written evidence;
            see <In href="/guides/tax-deductions-for-employees">tax deductions for employees</In>.
          </li>
        </ul>
        <p>
          The <In href="/leaving-australia-money-kit">Leaving Australia Money Kit</In> puts these steps in order, from
          your last payslip to closing accounts.
        </p>
      </GuideSection>
    </GuideArticle>
  );
}
