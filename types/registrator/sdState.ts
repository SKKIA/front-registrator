const stateDict: { [index: number]: string } = {
	0: 'Ошибка монтирования',
	1: 'Ошибка открытия файла',
	2: 'Ошибка записи',
	3: 'Ошибка ротации лога',
	4: 'Ок',
}

export const SdStateFromDto = (state: number) => stateDict[state];