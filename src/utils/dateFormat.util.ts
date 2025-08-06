import { format } from 'date-fns'

export function dateFormat(value: Date | number | string, mode: 'day' | 'time' = 'day'): string {
    if (!value) return ''

    let formatString = ''

    switch (mode) {
        case 'day':
            formatString = 'yyyy-MM-dd'
            break
        case 'time':
            formatString = 'yyyy-MM-dd HH:mm'
            break
        default:
            throw Error('invalid date format mode')
    }

    return format(new Date(value), formatString)
}