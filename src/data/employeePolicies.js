/**
 * Text of the two HR documents shown on /employee-policies.
 * The PDFs live in /private and are sent by /api/policy-download after the visitor fills the form. When a PDF changes, update its text here too.
 *
 * Block types: { list }, { text }, { note }, { heading }, { table }.
 * A list item is a string, or { label, text } for a bold lead-in.
 */
export const employeePolicies = [
  {
    id: "office-circular",
    title: "Office Circular",
    subtitle: "Effective Immediate",
    summary: "Working days, office timings, leave policy, notice period, bonus and performance policy.",
    file: "Digital-Orra-Office-Circular.pdf",
    sections: [
      { title: "Working Days", blocks: [{ list: ["Monday to Saturday"] }] },
      {
        title: "Weekday Timings",
        blocks: [
          {
            list: [
              { label: "Summer:", text: "9:00 AM – 6:00 PM" },
              { label: "Winter:", text: "Flexible arrival until 10:00 AM; total working hours must be completed." },
            ],
          },
          { heading: "Flexible Arrival Rules" },
          {
            table: {
              head: ["Arrival Status", "Outcome"],
              rows: [
                ["Arrival by 9:30 AM", "Normal working day; complete working hours."],
                ["1st late arrival after 9:30 AM", "Counts as Short Leave (2-hour deduction from monthly short leave)."],
                [
                  "2nd late arrival after 9:30 AM",
                  "The 2nd late arrival onwards will be counted as a Half-Day. This will continue up to the 5th late arrival. No additional short leave will be permitted on the same day. After the 5th Half-Day due to late arrivals, it will be treated as a Full-Day leave.",
                ],
                [
                  "If late arrival is informed to Manager/HR in advance",
                  "Employees are required to complete their full working hours by extending their working time as necessary, subject to the office operating hours until 7:00 PM.",
                ],
              ],
            },
          },
        ],
      },
      {
        title: "Lunch Time Policy",
        blocks: [
          { text: "Lunch break will be in two slots (1:30 PM–2:30 PM), with half of the staff in each slot, coordinated among team members." },
        ],
      },
      {
        title: "Saturday Timing",
        blocks: [
          {
            list: [
              "9:00 AM – 4:00 PM",
              "If arrival is adjusted as per any changed schedule, employees must still complete total working hours for the day.",
            ],
          },
        ],
      },
      {
        title: "Rainy Season Policy",
        blocks: [
          {
            list: [
              "On days of heavy rainfall, employees may report based on safety and convenience.",
              "Total working hours must be completed.",
              "Employees must coordinate with their reporting manager to ensure work is not affected.",
              {
                label: "Remote Work Policy (Weather-Based Approval):",
                text: "In case of heavy rainfall or adverse weather conditions, employees may be allowed to work from home, subject to prior approval. Employees must complete their designated working hours. Approval will be granted based on individual reliability, work performance, and business requirements, including adequate office staff availability.",
              },
            ],
          },
        ],
      },
      {
        title: "Leave Policy",
        blocks: [
          { heading: "A. Monthly Leave" },
          {
            list: [
              "1 paid leave per month.",
              "Unused leave can be carried forward to the next month.",
              "Leave must be applied at least 2 days in advance.",
              "Approval required in advance from HR/Reporting Manager.",
            ],
          },
          { heading: "B. Instant Leave" },
          { text: "(Leave applied one day prior or on the same day will be treated as Instant Leave. Each day of Instant Leave will be considered as 2 days for salary deduction.)" },
          {
            list: [
              "Limit: 6 per year; only 1 allowed every 2 months.",
              "Sickness/illness leave more than 1 day requires valid proof.",
              "Emergency cases with valid proof submitted to the HR department will be exempt from deduction.",
            ],
          },
          { heading: "C. Short Leave" },
          {
            list: [
              "2 hours short leave allowed once per month.",
              "Approval required in advance from HR/Reporting Manager.",
              "Cannot be carried forward.",
              "Must be informed in advance (at least one day prior).",
            ],
          },
          { heading: "D. Sandwich Leave" },
          { text: "If a holiday or weekly off falls between, immediately before, or immediately after two leave days, it will be treated as part of the leave period and counted as leave." },
          { heading: "E. Unauthorized Absence" },
          {
            list: [
              "Unapproved leave will be treated as a disciplinary action.",
              "Repeated violations may result in disciplinary action.",
            ],
          },
          { note: "Employees must take leave permission from their Manager and Team Lead. Leave will be approved based on their decision and finalized by the HR Department." },
        ],
      },
      {
        title: "Workplace Conduct",
        blocks: [
          {
            list: [
              "Phones and headphones are not allowed during working hours. Use requires prior permission from the reporting manager.",
              "Maintain professional behavior at all times. Any harassment, misconduct, or negligence in client projects will be subject to penalties.",
              "Salary details are strictly confidential and must not be disclosed to anyone.",
              "Any anti-company activity will be treated as serious misconduct and may result in disciplinary action.",
            ],
          },
        ],
      },
      {
        title: "Performance & Annual Increment Guidelines",
        blocks: [
          {
            list: [
              "Annual increment will depend on the overall performance of the employee.",
              "Performance will be reviewed based on work quality, attendance, discipline, and client/project handling.",
              "If any project is mishandled, harassment occurs, or work performance is unsatisfactory, penalties will be applied, and it may affect increment eligibility.",
            ],
          },
        ],
      },
      {
        title: "Notice Period & Full and Final Settlement Policy",
        blocks: [
          { text: "The notice period shall be 45 days. All pending reimbursements, previous month's salary, and notice period salary will remain on hold during this period. The same will be released as part of the Full and Final Settlement upon successful completion of the 45-day notice period." },
        ],
      },
      {
        title: "Performance Bonus (Monthly Assessment)",
        blocks: [
          { text: "Performance bonuses will be evaluated and awarded on a monthly basis. Employees who demonstrate extraordinary performance will be eligible to receive a bonus based on their individual contributions and results." },
        ],
      },
      {
        title: "Project Partnership Opportunity",
        blocks: [
          { text: "If an employee brings in a client from their own network, they may be eligible to become a partner in that specific project, subject to management approval and project terms." },
        ],
      },
      {
        title: "Employee Performance and PIP Policy",
        blocks: [
          { text: "In case of unsatisfactory performance or repeated errors in work, the employee will receive three written warnings. Thereafter, the employee will be placed under a Performance Improvement Plan (PIP). If performance does not improve during the PIP period, the management reserves the right to revise the job profile or initiate separation proceedings." },
        ],
      },
    ],
    closing: [
      {
        title: "Note",
        blocks: [
          { text: "Management reserves the right to amend or modify these policies at any time as required. Non-compliance with the above policies will result in strict disciplinary action." },
        ],
      },
    ],
  },
  {
    id: "rules-and-regulations",
    title: "Employee Rules & Regulations",
    subtitle: "Code of Conduct",
    summary: "Attendance, client handling, confidentiality, office discipline, company assets and disciplinary action.",
    file: "Digital-Orra-Employee-Rules-and-Regulations.pdf",
    sections: [
      {
        title: "Attendance & Punctuality",
        blocks: [
          {
            list: [
              "Employees must strictly follow the official office working hours.",
              "Employees arriving late must inform the management and provide a valid reason.",
              "Absence without prior information may be considered a serious disciplinary violation.",
              "Repeated late arrivals or taking leave without approval may result in action as per the company's applicable salary and leave policy.",
              "Employees are not permitted to leave the office during working hours without prior permission.",
            ],
          },
        ],
      },
      {
        title: "Leave Rules",
        blocks: [
          {
            list: [
              "All leaves must be approved in advance by the management/supervisor.",
              "In case of emergency leave, the employee must inform the management immediately.",
              "Leave taken without approval may be treated as unauthorized absence.",
              "Continuous absence without information may result in disciplinary action.",
            ],
          },
        ],
      },
      {
        title: "Work Responsibility",
        blocks: [
          {
            list: [
              "Every employee must complete assigned work within the given deadline and maintain proper quality standards.",
              "If any work remains pending, the employee must provide a valid reason and update the management regarding its status.",
              "Negligence, careless working, or repeated mistakes in client work may result in disciplinary action.",
              "Employees must not transfer or hand over their assigned work to another employee without prior permission.",
            ],
          },
        ],
      },
      {
        title: "Client Handling",
        blocks: [
          {
            list: [
              "Employees must communicate with clients in a professional, respectful, and appropriate manner.",
              "Arguing with clients, making false commitments, or giving unauthorized promises is strictly prohibited.",
              "Client information and business details must be kept strictly confidential.",
              "Employees are strictly prohibited from accepting personal payments, personal favors, or entering into personal business deals with company clients.",
            ],
          },
        ],
      },
      {
        title: "Company Confidentiality",
        blocks: [
          {
            list: [
              "All client data, passwords, documents, business strategies, designs, videos, files, and other company information must be kept strictly confidential.",
              "Confidential company information must not be shared through WhatsApp, social media, email, or with any external person without proper authorization.",
              "Misuse, unauthorized disclosure, copying, or distribution of company data will be considered serious misconduct.",
            ],
          },
        ],
      },
      {
        title: "Social Media Rules",
        blocks: [
          {
            list: [
              "No employee may post, delete, edit, modify, or make any changes to company or client social media accounts without authorization.",
              "Company and client account passwords must not be shared with any unauthorized person.",
              "Personal social media activities must not negatively affect the reputation, image, or business interests of the company or its clients.",
            ],
          },
        ],
      },
      {
        title: "Office Discipline",
        blocks: [
          {
            list: [
              "Abusive language, fighting, shouting, threatening behavior, or misconduct in the workplace is strictly prohibited.",
              "All employees must maintain respectful behavior toward colleagues, seniors, clients, and other staff members.",
              "Unnecessary gossip, disturbance, or interference in another employee's work is not permitted.",
              "Any intentional or negligent damage to company property may result in recovery and/or disciplinary action as per company policy.",
            ],
          },
        ],
      },
      {
        title: "Mobile Phone & Personal Work",
        blocks: [
          {
            list: [
              "Unnecessary mobile phone usage, watching reels/videos, gaming, or personal chatting during working hours should be avoided.",
              "Employees must not engage in personal freelancing, private business, or work for another organization during office hours without prior approval from management.",
            ],
          },
        ],
      },
      {
        title: "Company Assets",
        blocks: [
          {
            list: [
              "Laptops, computers, cameras, hard drives, software, internet facilities, documents, and other company assets must be used responsibly and only for authorized purposes.",
              "Company property must not be taken outside the office without prior permission.",
              "In case of loss or damage caused by negligence or unauthorized use, the employee may be required to provide an explanation and recovery may be made as per applicable company policy and law.",
            ],
          },
        ],
      },
      {
        title: "Work Quality & Performance",
        blocks: [
          {
            list: [
              "Employees are expected to take their assigned targets, duties, and responsibilities seriously.",
              "Continuous poor performance, negligence, failure to meet deadlines, or failure to perform assigned duties may result in a warning or performance review.",
              "Employees must provide timely work updates, reports, and status information to the management whenever required.",
            ],
          },
        ],
      },
      {
        title: "Resignation & Notice Period",
        blocks: [
          {
            list: [
              "Employees must submit a written resignation before leaving the company in accordance with the applicable company policy.",
              "The employee must properly serve the applicable notice period.",
              "Before leaving the company, the employee must complete all required handovers, including company files, passwords, documents, devices, client information, and pending work.",
              "No company property or confidential information may be retained after the employee's separation from the company.",
            ],
          },
        ],
      },
      {
        title: "Strictly Prohibited Activities",
        blocks: [
          { text: "The following activities are strictly prohibited:" },
          {
            list: [
              "Theft, unauthorized copying, or misuse of company/client data.",
              "Leakage or unauthorized disclosure of confidential information.",
              "Fake attendance, false reporting, or providing incorrect information intentionally.",
              "Unauthorized financial dealings with clients or on behalf of the company.",
              "Intentionally damaging the reputation or business interests of the company.",
              "Harassment, threats, abusive behavior, fighting, or violence in the workplace.",
              "Unauthorized use of company resources, equipment, software, accounts, or data for personal or business purposes.",
              "Sharing company/client passwords or access credentials with unauthorized persons.",
              "Using company/client information for personal benefit without written authorization.",
            ],
          },
        ],
      },
    ],
    closing: [
      {
        title: "Disciplinary Action",
        blocks: [
          { text: "In case of violation of company rules, management may take appropriate disciplinary action depending on the nature and seriousness of the violation, which may include:" },
          { note: "Verbal Warning → Written Warning → Salary/Leave Adjustment as per Applicable Policy → Final Warning → Suspension/Termination", label: "" },
          { text: "In cases of serious misconduct, fraud, data misuse, confidentiality breach, harassment, violence, or other serious violations, the company reserves the right to take appropriate disciplinary and/or legal action in accordance with applicable laws and company policies." },
        ],
      },
      {
        title: "Employee Declaration",
        blocks: [
          { text: "I hereby confirm that I have read, understood, and agreed to follow all the rules and regulations of Digital ORRA." },
          { text: "I agree to perform my assigned duties honestly, responsibly, professionally, and within the required timelines. I understand that violation of company rules may result in disciplinary action as per applicable company policy and law." },
          { note: "To sign the declaration, download the PDF. It has the name, signature and date fields.", label: "" },
        ],
      },
    ],
  },
];
