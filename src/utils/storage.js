const STORAGE_KEY = 'study-task-react-items';

export function getStoredTasks() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    return rawData ? JSON.parse(rawData) : [];
  } catch (error) {
    console.error('Görevler okunurken hata oluştu:', error);
    return [];
  }
}

export function saveStoredTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Görevler kaydedilirken hata oluştu:', error);
  }
}
