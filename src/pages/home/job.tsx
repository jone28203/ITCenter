import React, { useEffect, useState } from "react";
import { JobApi } from "../../api/axios";
import type { Job } from "../../models/Job";

import ApplyFormModal from "./ApplyFormModal";
function useInView(threshold = 0.18) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [threshold]);
  return [ref, inView] as const;
}

function FadeInOnScroll({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const [ref, inView] = useInView(0.18);
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : "translateY(120px) scale(0.92)",
        filter: inView ? "blur(0px)" : "blur(6px)",
        transition: `
          opacity 1.6s ${delay}ms cubic-bezier(0.23,1,0.32,1),
          transform 1.6s ${delay}ms cubic-bezier(0.23,1,0.32,1),
          filter 1.2s ${delay}ms cubic-bezier(0.23,1,0.32,1)
        `,
      }}
    >
      {children}
    </div>
  );
}

const Careers: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await JobApi.getAllJobs();
        setJobs(res.data.slice(0,3));
      } catch (error) {
        console.error("Lỗi khi load jobs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (jobs.length == 0 && !loading) {
    return (
      <div className="text-center py-20 text-gray-600">
        Đang tải dữ liệu...
      </div>
    );
  }

  return (
    <section id="careers" className="relative p-0 overflow-hidden bg-white">
      <div className="relative z-10 bg-gradient-to-b from-blue-50 via-white to-blue-100 pt-20 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeInOnScroll>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
                Tuyển dụng
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded"></div>
            </div>
          </FadeInOnScroll>

          {/* Careers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="relative bg-white rounded-3xl overflow-hidden shadow-xl border-2 border-transparent flex flex-col"
                style={{ minHeight: 420 }}
              >
                {/* Job Image */}
                <div className="relative h-48 overflow-hidden group shrink-0">
                  <img
                    src={`https://localhost:7242${job.imageUrl}`}
                    alt={job.position}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-4 py-1 rounded-full text-sm font-semibold shadow">
                    {job.salary}
                  </div>
                </div>
                {/* Job Content */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-xl font-bold text-blue-700 group-hover:text-blue-900 transition-colors mb-3">
                      {job.position}
                    </h3>
                    <span className="text-sm font-semibold text-gray-700">
                      Yêu cầu
                    </span>
                    <div className="list-disc pl-5 mb-4 text-sm text-gray-600 font-semibold ">
                      {job.requirements.split("\n").map((line, idx) => (
                        <li key={idx}>{line}</li>
                      ))}
                    </div>
                    <p className="text-gray-600 mb-6 min-h-[60px] font-semibold">
                      {job.description}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedJob(job)}
                    className="w-full text-center bg-gradient-to-r from-blue-500 to-cyan-400 text-white rounded-lg px-6 py-3 font-semibold shadow hover:from-blue-600 hover:to-cyan-500 transition-all"
                  >
                    Ứng tuyển ngay
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {selectedJob && (
        <ApplyFormModal
          jobTitle={selectedJob.position}
          onClose={() => setSelectedJob(null)}
        />
      )}
    </section>
  );
};

export default Careers;
