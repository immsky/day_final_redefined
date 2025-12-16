namespace UniversityApi.Models
{
    public class Student
    {
        public int Id { get; set; }
        public string StudentName { get; set; } = string.Empty;
        public DateTime StudentBirthDate { get; set; }
        public string StudentBloodGroup { get; set; } = string.Empty;
        public string StudentPlaceOfOrigin { get; set; } = string.Empty;
        public double Student12thPercentage { get; set; }
        public string StudentCollegeName { get; set; } = string.Empty;
        public double StudentCgpa { get; set; }
    }
}
