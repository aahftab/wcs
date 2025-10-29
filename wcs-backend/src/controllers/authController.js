import bcrypt from 'bcryptjs';
import { validationResult } from 'express-validator';
import { signToken } from '../utils/jwt.js';
import { User } from '../models/user.js';
import { Student } from '../models/student.js';
import { Department } from '../models/department.js';
import { Hall } from '../models/hall.js';

const validateRequest = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return false;
  }
  return true;
};

export const register = async (req, res) => {
  console.log('Registering user with data:');
  if (!validateRequest(req, res)) {
    return;
  }
  const { username, password, role } = req.body;

  try {
    const existingUser = await User.findOne({ where: { username } });
    if (existingUser) {
      return res.status(409).json({ error: 'Username already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password_hash: passwordHash, role });

    res.status(201).json({
      user: {
        user_id: user.user_id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Registration failed', error);
    res.status(500).json({ error: 'Registration failed' });
  }
};

export const login = async (req, res) => {
  if (!validateRequest(req, res)) {
    return;
  }

  const { username, password } = req.body;

  try {
    const user = await User.findOne({ where: { username } });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = signToken({ userId: user.user_id, role: user.role });

    const response = {
      token,
      user: {
        user_id: user.user_id,
        username: user.username,
        role: user.role,
      },
    };

    // If user is a student, check if they have a profile
    if (user.role === 'student') {
      const student = await Student.findOne({
        where: { user_id: user.user_id },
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

      if (student) {
        response.studentProfile = {
          student_id: student.student_id,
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
        };
      } else {
        response.studentProfile = null;
      }
    }

    res.json(response);
  } catch (error) {
    console.error('Login failed', error);
    res.status(500).json({ error: 'Login failed' });
  }
};

export const resetPassword = async (req, res) => {
  if (!validateRequest(req, res)) {
    return;
  }

  const { username, newPassword } = req.body;

  try {
    const user = await User.findOne({ where: { username } });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const passwordHash = await bcrypt.hash(newPassword, 10);
    await user.update({ password_hash: passwordHash });

    res.json({ message: 'Password reset successful' });
  } catch (error) {
    console.error('Password reset failed', error);
    res.status(500).json({ error: 'Password reset failed' });
  }
};
