using UniversityApi.DTOs;
using UniversityApi.Models;

namespace UniversityApi.Services
{
    public interface IStudentService
    {
        Task<List<Student>> GetAllAsync();
        Task<Student?> GetByIdAsync(int id);
        Task<Student> CreateAsync(StudentCreateDto dto);
        Task<bool> UpdateAsync(int id, StudentCreateDto dto);
        Task<bool> DeleteAsync(int id);
    }
}
