import { useNavigate } from 'react-router-dom';
import StudentForm from '../components/StudentForm';
import { createStudent } from '../services/api';

export default function Registration() {
  const navigate = useNavigate();

  async function handleCreate(payload) {
    await createStudent(payload);
    navigate('/students', { state: { message: 'Student registered successfully' } });
  }

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">New entry</p>
        <h2>Registration</h2>
      </div>

      <StudentForm onSubmit={handleCreate} submitLabel="Register Student" />
    </>
  );
}