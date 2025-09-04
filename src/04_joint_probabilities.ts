import { loadDataset } from './helpers';
import type { Student } from './type';

// 1. P(female AND pass)
function computeFemaleAndPass(data: Student[]) {
  const matchingRows = data.filter(row => row.gender === 'female' && row.exam_result === 'pass');
  return matchingRows.length / data.length;
}

// 2. P(female AND fail)
function computeFemaleAndFail(data: Student[]) {
  const matchingRows = data.filter(row => row.gender === 'female' && row.exam_result === 'fail');
  return matchingRows.length / data.length;
}

// 3. P(male AND pass)
function computeMaleAndPass(data: Student[]) {
  const matchingRows = data.filter(row => row.gender === 'male' && row.exam_result === 'pass');
  return matchingRows.length / data.length;
}

// 4. P(male AND fail)
function computeMaleAndFail(data: Student[]) {
  const matchingRows = data.filter(row => row.gender === 'male' && row.exam_result === 'fail');
  return matchingRows.length / data.length;
}

// 5. P(pass AND high income)
function computePassAndHighIncome(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'pass' && row.family_income === 'high');
  return matchingRows.length / data.length;
}

// 6. P(fail AND low income)
function computeFailAndLowIncome(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'fail' && row.family_income === 'low');
  return matchingRows.length / data.length;
}

// 7. P(pass AND parent educated)
function computePassAndParentEducated(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'pass' && row.parent_educated === 'yes');
  return matchingRows.length / data.length;
}

// 8. P(fail AND parent not educated)
function computeFailAndParentNotEducated(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'fail' && row.parent_educated === 'no');
  return matchingRows.length / data.length;
}

// 9. P(pass AND extracurricular)
function computePassAndExtracurricular(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'pass' && row.extracurricular === 'yes');
  return matchingRows.length / data.length;
}

// 10. P(fail AND no extracurricular)
function computeFailAndNoExtracurricular(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'fail' && row.extracurricular === 'no');
  return matchingRows.length / data.length;
}

// 11. P(pass AND internet access)
function computePassAndInternetAccess(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'pass' && row.internet_access === 'yes');
  return matchingRows.length / data.length;
}

// 12. P(fail AND no internet access)
function computeFailAndNoInternetAccess(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'fail' && row.internet_access === 'no');
  return matchingRows.length / data.length;
}

// 13. P(pass AND previous grade = A)
function computePassAndPreviousGradeA(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'pass' && row.previous_grade === 'A');
  return matchingRows.length / data.length;
}

// 14. P(fail AND previous grade = F)
function computeFailAndPreviousGradeF(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'fail' && row.previous_grade === 'F');
  return matchingRows.length / data.length;
}

// 15. P(pass AND visual learning)
function computePassAndVisualLearning(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'pass' && row.learning_style === 'visual');
  return matchingRows.length / data.length;
}

// 16. P(fail AND kinesthetic learning)
function computeFailAndKinestheticLearning(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'fail' && row.learning_style === 'kinesthetic');
  return matchingRows.length / data.length;
}

// 17. P(pass AND public school)
function computePassAndPublicSchool(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'pass' && row.school_type === 'public');
  return matchingRows.length / data.length;
}

// 18. P(fail AND private school)
function computeFailAndPrivateSchool(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'fail' && row.school_type === 'private');
  return matchingRows.length / data.length;
}

// 19. P(pass AND high teacher quality)
function computePassAndHighTeacherQuality(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'pass' && row.teacher_quality === 'high');
  return matchingRows.length / data.length;
}

// 20. P(fail AND low teacher quality)
function computeFailAndLowTeacherQuality(data: Student[]) {
  const matchingRows = data.filter(row => row.exam_result === 'fail' && row.teacher_quality === 'low');
  return matchingRows.length / data.length;
}

// Main function to demonstrate usage
async function main() {
  try {
    const data = await loadDataset();

    console.log(`P(female AND pass) = ${(computeFemaleAndPass(data)).toFixed(4)}`);
    console.log(`P(female AND fail) = ${(computeFemaleAndFail(data)).toFixed(4)}`);
    console.log(`P(male AND pass) = ${(computeMaleAndPass(data)).toFixed(4)}`);
    console.log(`P(male AND fail) = ${(computeMaleAndFail(data)).toFixed(4)}`);
    console.log(`P(pass AND high income) = ${(computePassAndHighIncome(data)).toFixed(4)}`);
    console.log(`P(fail AND low income) = ${(computeFailAndLowIncome(data)).toFixed(4)}`);
    console.log(`P(pass AND parent educated) = ${(computePassAndParentEducated(data)).toFixed(4)}`);
    console.log(`P(fail AND parent not educated) = ${(computeFailAndParentNotEducated(data)).toFixed(4)}`);
    console.log(`P(pass AND extracurricular) = ${(computePassAndExtracurricular(data)).toFixed(4)}`);
    console.log(`P(fail AND no extracurricular) = ${(computeFailAndNoExtracurricular(data)).toFixed(4)}`);
    console.log(`P(pass AND internet access) = ${(computePassAndInternetAccess(data)).toFixed(4)}`);
    console.log(`P(fail AND no internet access) = ${(computeFailAndNoInternetAccess(data)).toFixed(4)}`);
    console.log(`P(pass AND previous grade = A) = ${(computePassAndPreviousGradeA(data)).toFixed(4)}`);
    console.log(`P(fail AND previous grade = F) = ${(computeFailAndPreviousGradeF(data)).toFixed(4)}`);
    console.log(`P(pass AND visual learning) = ${(computePassAndVisualLearning(data)).toFixed(4)}`);
    console.log(`P(fail AND kinesthetic learning) = ${(computeFailAndKinestheticLearning(data)).toFixed(4)}`);
    console.log(`P(pass AND public school) = ${(computePassAndPublicSchool(data)).toFixed(4)}`);
    console.log(`P(fail AND private school) = ${(computeFailAndPrivateSchool(data)).toFixed(4)}`);
    console.log(`P(pass AND high teacher quality) = ${(computePassAndHighTeacherQuality(data)).toFixed(4)}`);
    console.log(`P(fail AND low teacher quality) = ${(computeFailAndLowTeacherQuality(data)).toFixed(4)}`);
  } catch (error) {
    console.error('Error:', error);
  }
}

main();