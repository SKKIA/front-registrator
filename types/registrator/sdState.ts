const memoryStateDict: { [index: string]: string } = {
	MOUNT_ERROR: 'Ошибка монтирования',
	FILE_OPEN_ERROR: 'Ошибка открытия файла',
	WRITE_ERROR: 'Ошибка записи',
	LOG_ROTATION_ERROR: 'Ошибка ротации лога',
	OK: 'Ок',
}

export enum IMemoryStateDTO {
	MOUNT_ERROR = 'MOUNT_ERROR',         // Ошибка монтирования
	FILE_OPEN_ERROR = 'FILE_OPEN_ERROR', // Ошибка открытия файла
	WRITE_ERROR = 'WRITE_ERROR',         // Ошибка записи
	LOG_ROTATION_ERROR = 'LOG_ROTATION_ERROR', // Ошибка ротации лога
	OK = 'OK',                           // Успешное выполнение
}

export const SdStateFromDto = (state: IMemoryStateDTO) => memoryStateDict[state];