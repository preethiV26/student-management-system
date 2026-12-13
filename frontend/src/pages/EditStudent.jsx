import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import StudentForm from '../components/StudentForm';
import { getStudent, updateStudent } from '../services/api';

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const json = await getStudent(id);
        if (!cancelled) setStudent(json.data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleUpdate(payload) {
    await updateStudent(id, payload);
    navigate('/students', { state: { message: 'Student updated successfully' } });
  }

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">Update record</p>
        <h2>Edit Student</h2>
      </div>

      {loading && <div className="state-msg">Loading...</div>}
      {error && <div className="state-msg error">{error}</div>}
      {student && (
        <StudentForm
          key={student.id}
          initialValues={student}
          onSubmit={handleUpdate}
          submitLabel="Save Changes"
          showStatus
        />
      )}
    </>
  );
}