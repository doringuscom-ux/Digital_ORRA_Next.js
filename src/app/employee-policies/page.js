import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSeoMetadata } from "@/lib/getSeoMetadata";
import { employeePolicies } from "@/data/employeePolicies";
import { AlertCircle, Download, ExternalLink, FileText } from "@/lib/icons";

export async function generateMetadata() {
  return await getSeoMetadata("/employee-policies");
}

const bodyText = "text-[14.5px] sm:text-[15.5px] text-gray-200 leading-relaxed font-light";

function Block({ block }) {
  if (block.heading) {
    return <h4 className="pt-2 text-sm sm:text-base font-bold text-cyan-300">{block.heading}</h4>;
  }

  if (block.text) {
    return <p className={bodyText}>{block.text}</p>;
  }

  if (block.note) {
    const label = block.label ?? "Note:";
    return (
      <p className={`${bodyText} rounded-xl border border-cyan-500/25 bg-cyan-500/10 px-4 py-3`}>
        {label && <strong className="font-bold text-white">{label} </strong>}
        {block.note}
      </p>
    );
  }

  if (block.table) {
    return (
      <dl className="overflow-hidden rounded-xl border border-white/15">
        <div className="hidden sm:grid grid-cols-[2fr_3fr] bg-white/10 text-sm font-bold text-white" aria-hidden="true">
          {block.table.head.map((cell) => (
            <span key={cell} className="px-4 py-3">{cell}</span>
          ))}
        </div>
        {block.table.rows.map(([status, outcome]) => (
          <div key={status} className="grid sm:grid-cols-[2fr_3fr] border-t border-white/10 text-sm">
            <dt className="px-4 pt-3 sm:pb-3 font-semibold text-white">{status}</dt>
            <dd className="px-4 pt-1 pb-3 sm:pt-3 text-gray-200 font-light leading-relaxed">{outcome}</dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <ul className="space-y-2.5">
      {block.list.map((item) => {
        const { label, text } = typeof item === "string" ? { text: item } : item;
        return (
          <li key={text} className={`${bodyText} flex items-start gap-3`}>
            <span className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-pink-400 flex-shrink-0"></span>
            <span className="min-w-0">
              {label && <strong className="font-bold text-white">{label} </strong>}
              {text}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function DownloadButton({ doc }) {
  return (
    <a
      href={doc.pdf}
      download
      aria-label={`Download ${doc.title} PDF`}
      className="btn-glow-pink px-6 py-3.5 rounded-full text-sm font-bold inline-flex items-center justify-center gap-2.5"
    >
      <Download className="w-4 h-4" />
      <span>Download PDF</span>
    </a>
  );
}

function OpenButton({ doc }) {
  return (
    <a
      href={doc.pdf}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${doc.title} PDF in a new tab`}
      className="px-6 py-3.5 rounded-full text-sm font-bold inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors"
    >
      <ExternalLink className="w-4 h-4 text-cyan-300" />
      <span>View PDF</span>
    </a>
  );
}

export default function EmployeePoliciesPage() {
  return (
    <main className="min-h-screen bg-[#070D1E] text-white selection:bg-pink-500 selection:text-white relative flex flex-col justify-between">
      <Navbar />

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 md:pt-44 md:pb-24">
        <header className="mb-10 md:mb-14">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight">
            Employee{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
              Policies
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-gray-300 font-light leading-relaxed">
            Read the Digital ORRA office circular and employee rules here, or download each one as a PDF.
          </p>
        </header>

        {/* Quick access: jump to a document or download it */}
        <div className="grid md:grid-cols-2 gap-5 mb-16 md:mb-20">
          {employeePolicies.map((doc) => (
            <div key={doc.id} className="flex flex-col rounded-3xl p-6 sm:p-8 bg-[#0B132B] border border-white/15">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <a href={`#${doc.id}`} className="text-xl font-black tracking-tight hover:text-cyan-300 transition-colors">
                    {doc.title}
                  </a>
                  <p className="mt-1.5 text-sm text-gray-300 font-light leading-relaxed">{doc.summary}</p>
                </div>
              </div>
              <div className="mt-auto flex flex-wrap gap-3">
                <DownloadButton doc={doc} />
                <OpenButton doc={doc} />
              </div>
            </div>
          ))}
        </div>

        {employeePolicies.map((doc) => (
          <section key={doc.id} id={doc.id} className="scroll-mt-28 md:scroll-mt-32 mb-16 md:mb-24 last:mb-0">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
              <div>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight">{doc.title}</h2>
                <p className="mt-2 text-sm text-pink-400 font-bold">{doc.subtitle}</p>
              </div>
              <div className="flex-shrink-0">
                <DownloadButton doc={doc} />
              </div>
            </div>

            <div className="space-y-5">
              {doc.sections.map((section, i) => (
                <article key={section.title} className="p-5 sm:p-7 rounded-2xl bg-[#0B132B] border border-white/10">
                  <h3 className="flex items-start gap-3 mb-4 text-lg sm:text-xl font-bold text-white">
                    <span className="text-pink-400 tabular-nums">{i + 1}.</span>
                    <span>{section.title}</span>
                  </h3>
                  <div className="space-y-4">
                    {section.blocks.map((block, j) => (
                      <Block key={j} block={block} />
                    ))}
                  </div>
                </article>
              ))}

              {doc.closing.map((section) => (
                <article key={section.title} className="p-5 sm:p-7 rounded-2xl bg-[#111C3D] border border-pink-500/30">
                  <h3 className="flex items-center gap-3 mb-4 text-lg sm:text-xl font-bold text-white">
                    <AlertCircle className="w-5 h-5 text-pink-400 flex-shrink-0" />
                    <span>{section.title}</span>
                  </h3>
                  <div className="space-y-4">
                    {section.blocks.map((block, j) => (
                      <Block key={j} block={block} />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Footer hideCta={true} />
    </main>
  );
}
