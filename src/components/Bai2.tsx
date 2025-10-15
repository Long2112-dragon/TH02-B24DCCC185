import { useEffect, useState } from "react";x`x`
import axios from "axios";
import "./Bai2.css";
import { Routes, Route, Link, useParams } from "react-router-dom";

interface Student {
  id: number;
  name: string;
  email: string;
  address?: { city: string };
}

function StudentList() {
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => setStudents(res.data))
      .catch(() => alert("Lỗi tải danh sách sinh viên!"));
  }, []);

  return (
    <div className="bai2-container">
      <h2>🎓 Bài 2: Danh sách sinh viên</h2>
      <ul>
        {students.map((sv) => (
          <li key={sv.id}>
            <Link to={`/bai2/${sv.id}`}>{sv.name}</Link> - {sv.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

function StudentDetail() {
  const { id } = useParams();
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => setStudent(res.data))
      .catch(() => alert("Không tìm thấy sinh viên!"));
  }, [id]);

  if (!student) return <p>Đang tải...</p>;

  return (
    <div className="student-detail">
      <h3>Chi tiết sinh viên</h3>
      <p><b>Họ tên:</b> {student.name}</p>
      <p><b>Email:</b> {student.email}</p>
      <p><b>Địa chỉ:</b> {student.address?.city}</p>
      <Link to="/bai2">← Quay lại danh sách</Link>
    </div>
  );
}

function Bai2() {
  return (
    <Routes>
      <Route path="/" element={<StudentList />} />
      <Route path=":id" element={<StudentDetail />} />
    </Routes>
  );
}

export default Bai2;
