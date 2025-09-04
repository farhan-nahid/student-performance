import { loadDataset } from './helpers';
import type { Student } from './type';

// 1. Mean attendance percentage for failed students
function computeMeanAttendanceForFailed(data: Student[]) {
  const failedRows = data.filter(row => row.exam_result === 'fail');
  const totalAttendance = failedRows.reduce((sum, row) => sum + row.attendance_percentage, 0);
  return failedRows.length > 0 ? totalAttendance / failedRows.length : 0;
}

// 2. Mean attendance percentage for passed students
function computeMeanAttendanceForPassed(data: Student[]) {
  const passedRows = data.filter(row => row.exam_result === 'pass');
  const totalAttendance = passedRows.reduce((sum, row) => sum + row.attendance_percentage, 0);
  return passedRows.length > 0 ? totalAttendance / passedRows.length : 0;
}

// 3. Mean study hours for failed students
function computeMeanStudyHoursForFailed(data: Student[]) {
  const failedRows = data.filter(row => row.exam_result === 'fail');
  const totalStudyHours = failedRows.reduce((sum, row) => sum + row.daily_study_hours, 0);
  return failedRows.length > 0 ? totalStudyHours / failedRows.length : 0;
}

// 4. Mean study hours for passed students
function computeMeanStudyHoursForPassed(data: Student[]) {
  const passedRows = data.filter(row => row.exam_result === 'pass');
  const totalStudyHours = passedRows.reduce((sum, row) => sum + row.daily_study_hours, 0);
  return passedRows.length > 0 ? totalStudyHours / passedRows.length : 0;
}

// 5. Mean sleep hours for failed students
function computeMeanSleepHoursForFailed(data: Student[]) {
  const failedRows = data.filter(row => row.exam_result === 'fail');
  const totalSleepHours = failedRows.reduce((sum, row) => sum + row.sleep_hours, 0);
  return failedRows.length > 0 ? totalSleepHours / failedRows.length : 0;
}

// 6. Mean sleep hours for passed students
function computeMeanSleepHoursForPassed(data: Student[]) {
  const passedRows = data.filter(row => row.exam_result === 'pass');
  const totalSleepHours = passedRows.reduce((sum, row) => sum + row.sleep_hours, 0);
  return passedRows.length > 0 ? totalSleepHours / passedRows.length : 0;
}

// 7. Mean distance to school for failed students
function computeMeanDistanceForFailed(data: Student[]) {
  const failedRows = data.filter(row => row.exam_result === 'fail');
  const totalDistance = failedRows.reduce((sum, row) => sum + row.distance_to_school, 0);
  return failedRows.length > 0 ? totalDistance / failedRows.length : 0;
}

// 8. Mean distance to school for passed students
function computeMeanDistanceForPassed(data: Student[]) {
  const passedRows = data.filter(row => row.exam_result === 'pass');
  const totalDistance = passedRows.reduce((sum, row) => sum + row.distance_to_school, 0);
  return passedRows.length > 0 ? totalDistance / passedRows.length : 0;
}

// 9. Median attendance percentage for failed students
function computeMedianAttendanceForFailed(data: Student[]) {
  const failedRows = data.filter(row => row.exam_result === 'fail');
  const attendanceValues = failedRows.map(row => row.attendance_percentage).sort((a, b) => a - b);
  if (attendanceValues.length === 0) return 0;
  const mid = Math.floor(attendanceValues.length / 2);
  return attendanceValues.length % 2 === 0
    ? ((attendanceValues[mid - 1] ?? 0) + (attendanceValues[mid] ?? 0)) / 2
    : (attendanceValues[mid] ?? 0);
}

// 10. Median study hours for failed students
function computeMedianStudyHoursForFailed(data: Student[]) {
  const failedRows = data.filter(row => row.exam_result === 'fail');
  const studyHoursValues = failedRows.map(row => row.daily_study_hours).sort((a, b) => a - b);
  if (studyHoursValues.length === 0) return 0;
  const mid = Math.floor(studyHoursValues.length / 2);
  return studyHoursValues.length % 2 === 0
    ? ((studyHoursValues[mid - 1] ?? 0) + (studyHoursValues[mid] ?? 0)) / 2
    : (studyHoursValues[mid] ?? 0);
}

function computeMeanMobileScreenTimeForFailed(data: Student[]) {
  const failedRows = data.filter(row => row.exam_result === 'fail');
  const totalMobileScreenTime = failedRows.reduce((sum, row) => sum + row.mobile_screen_time, 0);
  return failedRows.length > 0 ? totalMobileScreenTime / failedRows.length : 0;
}

function computeMeanMobileScreenTimeForPassed(data: Student[]) {
  const passedRows = data.filter(row => row.exam_result === 'pass');
  const totalMobileScreenTime = passedRows.reduce((sum, row) => sum + row.mobile_screen_time, 0);
  return passedRows.length > 0 ? totalMobileScreenTime / passedRows.length : 0;
}

function computeMeanPcGamesTimeForFailed(data: Student[]) {
  const failedRows = data.filter(row => row.exam_result === 'fail');
  const totalPcGamesTime = failedRows.reduce((sum, row) => sum + row.pc_games_time, 0);
  return failedRows.length > 0 ? totalPcGamesTime / failedRows.length : 0;
}

function computeMeanPcGamesTimeForPassed(data: Student[]) {
  const passedRows = data.filter(row => row.exam_result === 'pass');
  const totalPcGamesTime = passedRows.reduce((sum, row) => sum + row.pc_games_time, 0);
  return passedRows.length > 0 ? totalPcGamesTime / passedRows.length : 0;
}

// Main function to demonstrate usage
async function main() {
  try {
    const data = await loadDataset();
    console.log(`Mean attendance for failed students = ${(computeMeanAttendanceForFailed(data)).toFixed(2)}%`);
    console.log(`Mean attendance for passed students = ${(computeMeanAttendanceForPassed(data)).toFixed(2)}%`);
    console.log(`Mean study hours for failed students = ${(computeMeanStudyHoursForFailed(data)).toFixed(2)} hours`);
    console.log(`Mean study hours for passed students = ${(computeMeanStudyHoursForPassed(data)).toFixed(2)} hours`);
    console.log(`Mean sleep hours for failed students = ${(computeMeanSleepHoursForFailed(data)).toFixed(2)} hours`);
    console.log(`Mean sleep hours for passed students = ${(computeMeanSleepHoursForPassed(data)).toFixed(2)} hours`);
    console.log(`Mean distance to school for failed students = ${(computeMeanDistanceForFailed(data)).toFixed(2)} km`);
    console.log(`Mean distance to school for passed students = ${(computeMeanDistanceForPassed(data)).toFixed(2)} km`);
    console.log(`Median attendance for failed students = ${(computeMedianAttendanceForFailed(data)).toFixed(2)}%`);
    console.log(`Median study hours for failed students = ${(computeMedianStudyHoursForFailed(data)).toFixed(2)} hours`);
    console.log(`Mean mobile screen time for failed students = ${(computeMeanMobileScreenTimeForFailed(data)).toFixed(2)} hours`);
    console.log(`Mean mobile screen time for passed students = ${(computeMeanMobileScreenTimeForPassed(data)).toFixed(2)} hours`);
    console.log(`Mean PC games time for failed students = ${(computeMeanPcGamesTimeForFailed(data)).toFixed(2)} hours`);
    console.log(`Mean PC games time for passed students = ${(computeMeanPcGamesTimeForPassed(data)).toFixed(2)} hours`);
  } catch (error) {
    console.error('Error:', error);
  }
}

main();