import { useState } from "react";
import Field from "../Components/Field";
import useGroups from "../Hooks/useGroups";

// Keep validation separate from the component.
function validateContribution(values) {
  const errors = {};

  if (!values.memberId) {
    errors.memberId = "Please select a member.";
  }

  if (!values.amount) {
    errors.amount = "Contribution amount is required.";
  } else if (
    !Number.isFinite(Number(values.amount)) ||
    Number(values.amount) <= 0
  ) {
    errors.amount = "Amount must be greater than zero.";
  }

  if (!values.date) {
    errors.date = "Contribution date is required.";
  } else {
    const selectedDate = new Date(`${values.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate > today) {
      errors.date = "Contribution date cannot be in the future.";
    }
  }

  return errors;
}

function RecordContribution({ groupId }) {
  const { groups, recordContribution } = useGroups();
  const group = groups.find((item) => item.id === groupId);
  const members = group?.members || [];

  const [values, setValues] = useState({
    memberId: "",
    amount: "",
    date: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));

    setSuccess("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateContribution(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    recordContribution(groupId, values);

    setValues({
      memberId: "",
      amount: "",
      date: "",
    });

    setErrors({});
    setSuccess("Contribution recorded successfully!");
  }

  return (
    <section className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="mb-2 text-xl font-bold text-white">
        Record Contribution
      </h2>

      <p className="mb-6 text-sm text-slate-400">
        Record a payment made by a group member.
      </p>

      {members.length === 0 ? (
        <p className="text-sm text-slate-400">
          Add a member before recording a contribution.
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          <Field
            label="Select Member"
            name="memberId"
            type="select"
            value={values.memberId}
            onChange={handleChange}
            error={errors.memberId}
          >
            <option value="">Choose a member</option>

            {members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </Field>

          <Field
            label="Contribution Amount (GH₵)"
            name="amount"
            type="number"
            value={values.amount}
            onChange={handleChange}
            error={errors.amount}
            placeholder="Enter amount"
          />

          <Field
            label="Contribution Date"
            name="date"
            type="date"
            value={values.date}
            onChange={handleChange}
            error={errors.date}
          />

          {success && (
            <p className="mb-4 text-sm text-emerald-400">
              {success}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Save Contribution
          </button>
        </form>
      )}
    </section>
  );
}

export default RecordContribution;
