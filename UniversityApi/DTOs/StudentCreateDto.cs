using System.ComponentModel.DataAnnotations;

namespace UniversityApi.DTOs
{
    public class StudentCreateDto
    {
        [Required] public string StudentName { get; set; } = string.Empty;
        [Required] public DateTime StudentBirthDate { get; set; }
        [Required] public string StudentBloodGroup { get; set; } = string.Empty;
        [Required] public string StudentPlaceOfOrigin { get; set; } = string.Empty;
        [Range(0,100)] public double Student12thPercentage { get; set; }
        [Required] public string StudentCollegeName { get; set; } = string.Empty;
        [Range(0,10)] public double StudentCgpa { get; set; }
    }
}
