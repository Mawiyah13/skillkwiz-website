"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { Upload, CheckCircle } from "lucide-react";

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  resume?: string;
}

export default function EmployerAssessmentRequest() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [candidateId, setCandidateId] = useState("PAN Card");
  const [resumeFileName, setResumeFileName] = useState("");
  const [jobFamily, setJobFamily] = useState("Job Family");
  const [skillsFamily, setSkillsFamily] = useState("Skills Family");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "C++",
    "Python",
  ]);
  const [costDept, setCostDept] = useState("HR");
  const [costUnit, setCostUnit] = useState("Talent Acquisition");
  const [costBu, setCostBu] = useState("TA-BU1");
  const [creditCard, setCreditCard] = useState("ICIC Card");

  const [errors, setErrors] = useState<FormErrors>({});
  const [showThankYou, setShowThankYou] = useState(false);
  const [submittedCandidate, setSubmittedCandidate] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!showThankYou) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowThankYou(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showThankYou]);

  const resetForm = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setCandidateId("PAN Card");
    setResumeFileName("");
    if (fileInputRef.current) fileInputRef.current.value = "";
    setJobFamily("Job Family");
    setSkillsFamily("Skills Family");
    setSelectedSkills(["C++", "Python"]);
    setCostDept("HR");
    setCostUnit("Talent Acquisition");
    setCostBu("TA-BU1");
    setCreditCard("ICIC Card");
    setErrors({});
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!firstName.trim()) {
      next.firstName = "First name is required.";
    }
    if (!lastName.trim()) {
      next.lastName = "Last name is required.";
    }
    if (!email.trim()) {
      next.email = "Candidate email is required.";
    } else if (!emailRegex.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!phone.trim()) {
      next.phone = "Candidate phone number is required.";
    }
    if (!resumeFileName) {
      next.resume = "Please upload the candidate's resume.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmittedCandidate(`${firstName.trim()} ${lastName.trim()}`.trim());
    setShowThankYou(true);
    resetForm();
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">
        Employer Skill
      </h1>
      <h1 className="text-3xl font-semibold text-center mb-6">
        Assessment Request
      </h1>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Candidate Name */}
        <div>
          <label className="block mb-2">
            Candidate Name <span className="text-red-400">*</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                  if (errors.firstName)
                    setErrors((prev) => ({ ...prev, firstName: undefined }));
                }}
                placeholder="First Name"
                aria-label="Candidate First Name"
                className={`w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] ${
                  errors.firstName ? "ring-2 ring-red-400" : ""
                }`}
              />
              {errors.firstName && (
                <p className="mt-1 text-xs text-red-300" role="alert">
                  {errors.firstName}
                </p>
              )}
            </div>
            <div>
              <input
                type="text"
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                  if (errors.lastName)
                    setErrors((prev) => ({ ...prev, lastName: undefined }));
                }}
                placeholder="Last Name"
                aria-label="Candidate Last Name"
                className={`w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] ${
                  errors.lastName ? "ring-2 ring-red-400" : ""
                }`}
              />
              {errors.lastName && (
                <p className="mt-1 text-xs text-red-300" role="alert">
                  {errors.lastName}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Candidate Email */}
        <div>
          <label htmlFor="req-candidate-email" className="block mb-2">
            Candidate Email <span className="text-red-400">*</span>
          </label>
          <input
            id="req-candidate-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email)
                setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="Enter Email"
            className={`w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] ${
              errors.email ? "ring-2 ring-red-400" : ""
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-300" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        {/* Candidate Phone */}
        <div>
          <label htmlFor="req-candidate-phone" className="block mb-2">
            Candidate Phone <span className="text-red-400">*</span>
          </label>
          <input
            id="req-candidate-phone"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone)
                setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder="Enter Phone No."
            className={`w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] ${
              errors.phone ? "ring-2 ring-red-400" : ""
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-300" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Candidate ID */}
        <div>
          <label htmlFor="req-candidate-id" className="block mb-2">
            Candidate ID
          </label>
          <div className="relative">
            <select
              id="req-candidate-id"
              value={candidateId}
              onChange={(e) => setCandidateId(e.target.value)}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
            >
              <option>PAN Card</option>
              <option>Aadhar Card</option>
              <option>Voter ID</option>
              <option>Passport</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                ></path>
              </svg>
            </div>
          </div>
        </div>

        {/* Upload Resume */}
        <div>
          <label className="block mb-2">
            Upload Resume <span className="text-red-400">*</span>
          </label>
          <label
            className={`w-full bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] flex items-center cursor-pointer ${
              errors.resume ? "ring-2 ring-red-400" : ""
            }`}
          >
            <Upload className="w-5 h-5 mr-2 flex-shrink-0" />
            <span className="truncate">
              {resumeFileName || "Upload your Resume"}
            </span>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) => {
                const file = e.target.files?.[0];
                setResumeFileName(file ? file.name : "");
                if (file && errors.resume) {
                  setErrors((prev) => ({ ...prev, resume: undefined }));
                }
              }}
            />
          </label>
          {errors.resume && (
            <p className="mt-1 text-xs text-red-300" role="alert">
              {errors.resume}
            </p>
          )}
        </div>

        {/* Skills */}
        <div>
          <label className="block mb-2">Skills</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="relative">
              <select
                value={jobFamily}
                onChange={(e) => setJobFamily(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option>Job Family</option>
                <option>IT</option>
                <option>Accounting</option>
                <option>Finance</option>
                <option>Law</option>
                <option>Pharmacy</option>
                <option>Architecture</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </div>
            <div className="relative">
              <select
                value={skillsFamily}
                onChange={(e) => setSkillsFamily(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option>Skills Family</option>
                <option>Programming Languages</option>
                <option>Frameworks</option>
                <option>Databases</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-[#333333] rounded p-4">
            <div className="flex flex-wrap gap-2">
              {selectedSkills.map((skill) => (
                <span
                  key={skill}
                  className="bg-white text-black px-3 py-1 rounded-full text-sm flex items-center"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Cost Unit */}
        <div>
          <label className="block mb-2">Cost Unit</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="relative">
              <select
                value={costDept}
                onChange={(e) => setCostDept(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option>HR</option>
                <option>Finance</option>
                <option>Operations</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </div>
            <div className="relative">
              <select
                value={costUnit}
                onChange={(e) => setCostUnit(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option>Talent Acquisition</option>
                <option>Recruitment</option>
                <option>Staffing</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          <div className="relative mb-4">
            <select
              value={costBu}
              onChange={(e) => setCostBu(e.target.value)}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
            >
              <option>TA-BU1</option>
              <option>TA-BU2</option>
              <option>TA-BU3</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                ></path>
              </svg>
            </div>
          </div>
        </div>

        {/* Credit Cards */}
        <div>
          <label htmlFor="req-credit-card" className="block mb-2">
            Credit Cards
          </label>
          <div className="relative">
            <select
              id="req-credit-card"
              value={creditCard}
              onChange={(e) => setCreditCard(e.target.value)}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
            >
              <option>ICIC Card</option>
              <option>HDFC Card</option>
              <option>SBI Card</option>
              <option>Axis Card</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                ></path>
              </svg>
            </div>
          </div>
        </div>

        {/* Authorization Text */}
        <div className="text-center text-sm">
          <p>
            I authorize Delos Infosystems Private Limited to debit the credit
            card account stated above for US $40 as payment for conducting the
            skill assessment of specified job candidate.
          </p>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            className="px-16 sm:px-20 py-2.5 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-medium hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Submit
          </button>
        </div>
      </form>

      {/* Thank-You Confirmation Popup */}
      {showThankYou && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="assessment-request-thank-you-heading"
          aria-describedby="assessment-request-thank-you-description"
          onClick={() => setShowThankYou(false)}
        >
          <div
            className="bg-white text-gray-900 rounded-xl shadow-2xl max-w-md w-full p-8 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
              <CheckCircle
                className="w-9 h-9 text-emerald-600"
                aria-hidden="true"
              />
            </div>
            <h2
              id="assessment-request-thank-you-heading"
              className="text-2xl font-bold text-[#00418d] mb-2"
            >
              Thank You!
            </h2>
            <p
              id="assessment-request-thank-you-description"
              className="text-gray-600 text-sm sm:text-base mb-6 leading-relaxed"
            >
              Your skill assessment request for{" "}
              <span className="font-semibold text-gray-900">
                {submittedCandidate || "your candidate"}
              </span>{" "}
              has been submitted successfully. Our team will follow up with
              assessment scheduling details shortly.
            </p>
            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              className="px-8 py-2.5 rounded-md bg-[#335f92] text-white font-medium hover:bg-[#00418d] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d] focus-visible:ring-offset-2"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
