
export function formatDate(
    value: string | number[] | null | undefined
): string {
    if (!value) {
        return "N/A";
    }

    let date: Date;

    if (Array.isArray(value)) {
        const [
            year, month, day,
            hour = 0, minute = 0, second = 0
        ] = value;

        date = new Date(
            year,
            month - 1,
            day,
            hour,
            minute,
            second
        );
    } else {
        date = new Date(value);
    }

    if (Number.isNaN(date.getTime())) {
        return "Invalid date";
    }

    return date.toLocaleString("en-CA", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}
