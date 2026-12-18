import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Field from "../Components/Field";
import useGroups from "../Hooks/useGroups";

// Validation stays outside the component.
function validateCreateGroup(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Group name is required.";
  }

  if (!values.contributionAmount) {
    errors.contributionAmount = "Contribution amount is required.";
  } else if (
    !Number.isFinite(Number(values.contributionAmount)) ||
    Number(values.contributionAmount) <= 0
  ) {
    errors.contributionAmount = "Amount must be greater than zero.";
  }

  if (!values.frequency) {
    errors.frequency = "Please select a frequency.";
  }

  if (!values.startDate) {
    errors.startDate = "Start date is required.";
  }

  return errors;
}

function CreateGroup() {
  const navigate = useNavigate();
  const { createGroup, saving, actionError, clearActionError } = useGroups();

  const [values, setValues] = useState({
    name: "",
    contributionAmount: "",
    frequency: "Weekly",
    startDate: "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    clearActionError();

    const validationErrors = validateCreateGroup(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {
      const newGroup = await createGroup({
        ...values,
        contributionAmount: Number(values.contributionAmount),
      });

      setValues({
        name: "",
        contributionAmount: "",
        frequency: "Weekly",
        startDate: "",
      });

      setErrors({});
      navigate(`/groups/${newGroup.id}`);
    } catch {
      // The context displays the server error.
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="mb-2 text-3xl font-bold text-white">
        Create a Savings Group
      </h1>

      <p className="mb-8 text-slate-400">
        Set up a new group and start saving together.
      </p>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-800 bg-slate-900 p-6"
      >
        <Field
          label="Group Name"
          name="name"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="e.g. Future Builders"
        />

        <Field
          label="Contribution Amount (GH₵)"
          name="contributionAmount"
          type="number"
          value={values.contributionAmount}
          onChange={handleChange}
          error={errors.contributionAmount}
          placeholder="Enter amount"
        />

        <Field
          label="Contribution Frequency"
          name="frequency"
          type="select"
          value={values.frequency}
          onChange={handleChange}
          error={errors.frequency}
        >
          <option value="Weekly">Weekly</option>
          <option value="Monthly">Monthly</option>
        </Field>

        <Field
          label="Start Date"
          name="startDate"
          type="date"
          value={values.startDate}
          onChange={handleChange}
          error={errors.startDate}
        />

        {actionError && (
          <p role="alert" className="mt-4 text-sm text-red-400">
            {actionError}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="mt-4 w-full rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Creating Group..." : "Create Group"}
        </button>
      </form>
    </main>
  );
}

export default CreateGroup;
