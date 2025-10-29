import { validationResult } from 'express-validator';
import { Student } from '../models/student.js';
import { Department } from '../models/department.js';
import { Hall } from '../models/hall.js';
import { User } from '../models/user.js';

const validateRequest = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return false;
  }
  return true;
};

export const getStudentProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const student = await Student.findOne({
      where: { user_id: userId },
      include: [
        {
          model: Department,
          attributes: ['department_id', 'name'],
        },
        {
          model: Hall,
          attributes: ['hall_id', 'name'],
        },
      ],
    });

    if (!student) {
      return res.status(404).json({ error: 'Student profile not found' });
    }

    res.json({
      student_id: student.student_id,
      user_id: student.user_id,
      name: student.name,
      enrollment_no: student.enrollment_no,
      department: {
        department_id: student.Department.department_id,
        name: student.Department.name,
      },
      hall: {
        hall_id: student.Hall.hall_id,
        name: student.Hall.name,
      },
    });
  } catch (error) {
    console.error('Failed to fetch student profile', error);
    res.status(500).json({ error: 'Failed to fetch student profile' });
  }
};

export const createStudentProfile = async (req, res) => {
  if (!validateRequest(req, res)) {
    return;
  }

  const { name, enrollment_no, department_id, hall_id } = req.body;
  const userId = req.user.id;

  try {
    // Check if student profile already exists
    const existingStudent = await Student.findOne({ where: { user_id: userId } });
    if (existingStudent) {
      return res.status(409).json({ error: 'Student profile already exists' });
    }

    // Check if enrollment number is already taken
    const existingEnrollment = await Student.findOne({ where: { enrollment_no } });
    if (existingEnrollment) {
      return res.status(409).json({ error: 'Enrollment number already exists' });
    }

    // Verify department exists
    const department = await Department.findByPk(department_id);
    if (!department) {
      return res.status(404).json({ error: 'Department not found' });
    }

    // Verify hall exists
    const hall = await Hall.findByPk(hall_id);
    if (!hall) {
      return res.status(404).json({ error: 'Hall not found' });
    }

    // Create student profile
    const student = await Student.create({
      user_id: userId,
      name,
      enrollment_no,
      department_id,
      hall_id,
    });

    // Fetch the created student with associations
    const createdStudent = await Student.findByPk(student.student_id, {
      include: [
        {
          model: Department,
          attributes: ['department_id', 'name'],
        },
        {
          model: Hall,
          attributes: ['hall_id', 'name'],
        },
      ],
    });

    res.status(201).json({
      student_id: createdStudent.student_id,
      user_id: createdStudent.user_id,
      name: createdStudent.name,
      enrollment_no: createdStudent.enrollment_no,
      department: {
        department_id: createdStudent.Department.department_id,
        name: createdStudent.Department.name,
      },
      hall: {
        hall_id: createdStudent.Hall.hall_id,
        name: createdStudent.Hall.name,
      },
    });
  } catch (error) {
    console.error('Failed to create student profile', error);
    res.status(500).json({ error: 'Failed to create student profile' });
  }
};

export const updateStudentProfile = async (req, res) => {
  if (!validateRequest(req, res)) {
    return;
  }

  const { name, enrollment_no, department_id, hall_id } = req.body;
  const userId = req.user.userId;

  try {
    const student = await Student.findOne({ where: { user_id: userId } });
    if (!student) {
      return res.status(404).json({ error: 'Student profile not found' });
    }

    // Check if enrollment number is already taken by another student
    if (enrollment_no && enrollment_no !== student.enrollment_no) {
      const existingEnrollment = await Student.findOne({ where: { enrollment_no } });
      if (existingEnrollment) {
        return res.status(409).json({ error: 'Enrollment number already exists' });
      }
    }

    // Verify department exists if provided
    if (department_id) {
      const department = await Department.findByPk(department_id);
      if (!department) {
        return res.status(404).json({ error: 'Department not found' });
      }
    }

    // Verify hall exists if provided
    if (hall_id) {
      const hall = await Hall.findByPk(hall_id);
      if (!hall) {
        return res.status(404).json({ error: 'Hall not found' });
      }
    }

    // Update student profile
    await student.update({
      name: name || student.name,
      enrollment_no: enrollment_no || student.enrollment_no,
      department_id: department_id || student.department_id,
      hall_id: hall_id || student.hall_id,
    });

    // Fetch the updated student with associations
    const updatedStudent = await Student.findByPk(student.student_id, {
      include: [
        {
          model: Department,
          attributes: ['department_id', 'name'],
        },
        {
          model: Hall,
          attributes: ['hall_id', 'name'],
        },
      ],
    });

    res.json({
      student_id: updatedStudent.student_id,
      user_id: updatedStudent.user_id,
      name: updatedStudent.name,
      enrollment_no: updatedStudent.enrollment_no,
      department: {
        department_id: updatedStudent.Department.department_id,
        name: updatedStudent.Department.name,
      },
      hall: {
        hall_id: updatedStudent.Hall.hall_id,
        name: updatedStudent.Hall.name,
      },
    });
  } catch (error) {
    console.error('Failed to update student profile', error);
    res.status(500).json({ error: 'Failed to update student profile' });
  }
};

export const getDepartments = async (req, res) => {
  try {
    const departments = await Department.findAll({
      attributes: ['department_id', 'name'],
      order: [['name', 'ASC']],
    });

    res.json(departments);
  } catch (error) {
    console.error('Failed to fetch departments', error);
    res.status(500).json({ error: 'Failed to fetch departments' });
  }
};

export const getHalls = async (req, res) => {
  try {
    const halls = await Hall.findAll({
      attributes: ['hall_id', 'name'],
      order: [['name', 'ASC']],
    });

    res.json(halls);
  } catch (error) {
    console.error('Failed to fetch halls', error);
    res.status(500).json({ error: 'Failed to fetch halls' });
  }
};
