using UniversityApi.DTOs;
using UniversityApi.Models;
using UniversityApi.Repositories;

namespace UniversityApi.Services
{
    public class StudentService : IStudentService
    {
        private readonly IStudentRepository _repo;

        public StudentService(IStudentRepository repo)
        {
            _repo = repo;
        }

        public Task<List<Student>> GetAllAsync() => _repo.GetAllAsync();

        public Task<Student?> GetByIdAsync(int id) => _repo.GetByIdAsync(id);

        public async Task<Student> CreateAsync(StudentCreateDto dto)
        {
            var student = new Student
            {
                StudentName = dto.StudentName,
                StudentBirthDate = dto.StudentBirthDate,
                StudentBloodGroup = dto.StudentBloodGroup,
                StudentPlaceOfOrigin = dto.StudentPlaceOfOrigin,
                Student12thPercentage = dto.Student12thPercentage,
                StudentCollegeName = dto.StudentCollegeName,
                StudentCgpa = dto.StudentCgpa
            };
            return await _repo.AddAsync(student);
        }

        public async Task<bool> UpdateAsync(int id, StudentCreateDto dto)
        {
            var student = await _repo.GetByIdAsync(id);
            if (student == null) return false;

            student.StudentName = dto.StudentName;
            student.StudentBirthDate = dto.StudentBirthDate;
            student.StudentBloodGroup = dto.StudentBloodGroup;
            student.StudentPlaceOfOrigin = dto.StudentPlaceOfOrigin;
            student.Student12thPercentage = dto.Student12thPercentage;
            student.StudentCollegeName = dto.StudentCollegeName;
            student.StudentCgpa = dto.StudentCgpa;

            await _repo.UpdateAsync(student);
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var student = await _repo.GetByIdAsync(id);
            if (student == null) return false;

            await _repo.DeleteAsync(student);
            return true;
        }
    }
}
