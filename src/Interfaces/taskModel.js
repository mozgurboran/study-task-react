export const TASK_STATUS = {
  TODO: 'Planlandı',
  IN_PROGRESS: 'Devam Ediyor',
  DONE: 'Tamamlandı',
};

export const PRIORITY_LEVELS = ['Düşük', 'Orta', 'Yüksek'];

export const createTaskModel = ({ title, course, dueDate, priority, status, description }) => ({
  id: crypto.randomUUID(),
  title: title.trim(),
  course: course.trim(),
  dueDate,
  priority,
  status,
  description: description.trim(),
  createdAt: new Date().toISOString(),
});
