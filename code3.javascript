function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => section.classList.add('hidden'));
    
    // Show selected section
    document.getElementById(sectionId).classList.remove('hidden');
}

// Default to featured
document.addEventListener('DOMContentLoaded', () => {
    showSection('featured');
});
