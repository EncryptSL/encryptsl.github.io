const BIRTH_YEAR = 1999;
const BIRTH_MONTH = 4; // 1–12
const BIRTH_DAY = 4;

export function getAge(now: Date = new Date()): number {
    let computedAge = now.getFullYear() - BIRTH_YEAR;
    const beforeBirthday =
        now.getMonth() + 1 < BIRTH_MONTH ||
        (now.getMonth() + 1 === BIRTH_MONTH && now.getDate() < BIRTH_DAY);

    return beforeBirthday ? computedAge - 1 : computedAge;
}

export const age: number = getAge();
export const year: number = new Date().getFullYear();
