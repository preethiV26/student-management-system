import { useState } from 'react';
import { Link } from 'react-router-dom';

const DEPARTMENTS = ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL'];

const EMPTY = {
  roll_number: '',
  name: '',
  email: '',
  phone: '',
  department: '',
  year: '',
  cgpa: '',
  dob: '',
  status: 'active',
};

function normalize(initial = {}) {
  const out = { ...EMPTY };
  Object.keys(EMPTY).forEach((key) => {
    if (initial[key] !== null && initial[key] !== undefined) {
      out[key] = String(initial[key]);
    }
  });
  return out;
}

function Field({ label, name, error, children }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {children}
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

export default function StudentForm({ initialValues, onSubmit, submitLabel, showStatus = false }) {
  const [values, setValues] = useState(() => normalize(initialValues));
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setFieldErrors((errs) => ({ ...errs, [name]: '' }));
  }

  function validate() {
    const errs = {};
    if (!values.roll_number.trim()) errs.roll_number = 'Roll number is required';
    if (!values.name.trim()) errs.name = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errs.email = 'Enter a valid email';
    if (values.phone.trim() && !/^[0-9]{10}$/.test(values.phone.trim())) {
      errs.phone = 'Phone must be 10 digits';
    }
    if (!values.department) errs.department = 'Select a department';
    if (!values.year) errs.year = 'Select a year';
    if (values.cgpa !== '' && (Number(values.cgpa) < 0 || Number(values.cgpa) > 10)) {
      errs.cgpa = 'CGPA must be between 0 and 10';
    }
    return errs;
  }

  function buildPayload() {
    const payload = {
      roll_number: values.roll_number.trim(),
      name: values.name.trim(),
      email: values.email.trim(),
      department: values.department,
      year: Number(values.year),
    };
    if (values.phone.trim()) payload.phone = values.phone.trim();
    if (values.cgpa !== '') payload.cgpa = Number(values.cgpa);
    if (values.dob) payload.dob = values.dob;
    if (showStatus) payload.status = values.status;
    return payload;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError('');

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      return;
    }

    setSaving(true);
    try {
      await onSubmit(buildPayload());
    } catch (err) {
      if (err.errors) {
        const mapped = {};
        err.errors.forEach((item) => {
          mapped[item.field] = item.message;
        });
        setFieldErrors(mapped);
      }
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const cls = (name, base) => `${base} ${fieldErrors[name] ? 'has-error' : ''}`;

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      {formError && <div className="form-alert">{formError}</div>}

      <div className="form-grid">
        <Field label="Roll number" name="roll_number" error={fieldErrors.roll_number}>
          <input id="roll_number" name="roll_number" className={cls('roll_number', 'input')}
            value={values.roll_number} onChange={handleChange} placeholder="CS001" />
        </Field>

        <Field label="Full name" name="name" error={fieldErrors.name}>
          <input id="name" name="name" className={cls('name', 'input')}
            value={values.name} onChange={handleChange} placeholder="Student name" />
        </Field>

        <Field label="Email" name="email" error={fieldErrors.email}>
          <input id="email" name="email" type="email" className={cls('email', 'input')}
            value={values.email} onChange={handleChange} placeholder="student@example.com" />
        </Field>

        <Field label="Phone (optional)" name="phone" error={fieldErrors.phone}>
          <input id="phone" name="phone" maxLength={10} className={cls('phone', 'input')}
            value={values.phone} onChange={handleChange} placeholder="10 digit number" />
        </Field>

        <Field label="Department" name="department" error={fieldErrors.department}>
          <select id="department" name="department" className={cls('department', 'select')}
            value={values.department} onChange={handleChange}>
            <option value="">Select department</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </Field>

        <Field label="Year" name="year" error={fieldErrors.year}>
          <select id="year" name="year" className={cls('year', 'select')}
            value={values.year} onChange={handleChange}>
            <option value="">Select year</option>
            {[1, 2, 3, 4].map((y) => (
              <option key={y} value={y}>Year {y}</option>
            ))}
          </select>
        </Field>

        <Field label="CGPA (optional)" name="cgpa" error={fieldErrors.cgpa}>
          <input id="cgpa" name="cgpa" type="number" step="0.01" min="0" max="10"
            className={cls('cgpa', 'input')} value={values.cgpa} onChange={handleChange}
            placeholder="8.50" />
        </Field>

        <Field label="Date of birth (optional)" name="dob" error={fieldErrors.dob}>
          <input id="dob" name="dob" type="date" className={cls('dob', 'input')}
            value={values.dob} onChange={handleChange} />
        </Field>

        {showStatus && (
          <Field label="Status" name="status" error={fieldErrors.status}>
            <select id="status" name="status" className={cls('status', 'select')}
              value={values.status} onChange={handleChange}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </Field>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn" disabled={saving}>
          {saving ? 'Saving...' : submitLabel}
        </button>
        <Link to="/students" className="btn-sm">Cancel</Link>
      </div>
    </form>
  );
}