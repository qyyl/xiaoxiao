<script>
// Converted from Vue 2 to Vue 3
// Original component: z-date
export default {
    props: ['date'],
    data() {
        return {
            month_str: {
                '01': 'JAN', '02': 'FEB', '03': 'MAR',
                '04': 'APR', '05': 'MAY', '06': 'JUN',
                '07': 'JUL', '08': 'AUG', '09': 'SEP', '10': 'OCT', '11': 'NOV', '12': 'DEC'
            },
            month: "",
            day: "",
        }
    },
    mounted() {
        let dateArray = this.date.split("-")
        this.month = dateArray[1]
        this.day = dateArray[2]
    },
    template: `<div style="width: 40px;height:46px;border: 1px solid #EEE;margin: 10px 10px 10px 0;">
                    <p style="height:20px;line-height:20px;background: #3381FC;color:white;text-align: center;font-size: 10px;">{{month_str[month]}}</p>
                    <p style="text-align: center;height:26px;line-height: 26px;">{{day}}</p>
                </div>`
};
</script>
