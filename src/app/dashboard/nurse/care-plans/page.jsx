const carePlans = [
  {
    id: 1,
    patient: "John Carter",
    bed: "B-02",
    goal: "Stabilise oxygen levels above 94%",
    tasks: ["Oxygen therapy as prescribed", "Observations every 2 hours", "Encourage deep breathing exercises"],
    review: "Tomorrow, 09:00 AM",
  },
  {
    id: 2,
    patient: "Sarah Khan",
    bed: "A-04",
    goal: "Safe post-operative recovery",
    tasks: ["Wound dressing check twice daily", "Pain assessment every 4 hours", "Early mobilisation with support"],
    review: "30 Nov, 10:00 AM",
  },
  {
    id: 3,
    patient: "Ahmed Hassan",
    bed: "C-03",
    goal: "Maintain stable blood glucose",
    tasks: ["Blood glucose check before meals", "Diet and fluid monitoring", "Medication adherence review"],
    review: "01 Dec, 11:30 AM",
  },
];

export default function NurseCarePlans() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[var(--textDark)] mb-2">Care Plans</h1>
        <p className="text-[var(--textLight)]">Active care plans for your assigned patients</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {carePlans.map((plan) => (
          <div key={plan.id} className="bg-white p-5 rounded-xl shadow-[var(--shadowCard)]">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h2 className="font-semibold text-[var(--textDark)]">{plan.patient}</h2>
                <p className="text-sm text-[var(--textLight)]">Bed {plan.bed}</p>
              </div>
              <span className="text-xs text-[var(--textLight)]">Review: {plan.review}</span>
            </div>
            <p className="text-sm font-medium text-[var(--brandColor)] mb-3">Goal: {plan.goal}</p>
            <ul className="space-y-2">
              {plan.tasks.map((task) => (
                <li key={task} className="text-sm text-[var(--textLight)] p-2 rounded-lg border border-[var(--borderLight)]">
                  {task}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}