document.getElementById('contactForm')?.addEventListener('submit', function(e){
    e.preventDefault();
    alert('Thanks! Your message has been recorded locally. Replace this with real form handling before publishing.');
    this.reset();
});
document.getElementById('clearForm')?.addEventListener('click', function(){
    document.getElementById('contactForm').reset();
});
document.getElementById('downloadResume')?.addEventListener('click', function(){
    const resumeText = `Piyush Kumar Yadav\nWeb Developer\n\nSkills: HTML, CSS, JavaScript, React, Node.js, MongoDB\n\nContact: piyuyadav018@gmail.com | 7523049850`;
    const blob = new Blob([resumeText], {type: 'text/plain'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'Resume_Piyush_Kumar_Yadav.txt'; document.body.appendChild(a);
    a.click(); a.remove(); URL.revokeObjectURL(url);
});
