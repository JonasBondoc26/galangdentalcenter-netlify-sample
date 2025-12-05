import { Component } from '@angular/core';

@Component({
  selector: 'app-employee-directory',
  standalone: true,
  imports: [],
  templateUrl: './employee-directory.html',
  styleUrls: ['./employee-directory.css']
})
export class EmployeeDirectory {
  employees = [
    {
      empNo: 101,
      fullName: "Dr. Jean Galang",
      gender: "Female",
      email: "jeangalang@gmail.com",
      status: "Full-time",
      salary: 58000
    },
    {
      empNo: 102,
      fullName: "Dr. Allen Palmos",
      gender: "Male",
      email: "allenpalmos@gmail.com",
      status: "Part-time",
      salary: 35000
    }
  ];
}
