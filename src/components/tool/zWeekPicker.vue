<script>
// Converted from Vue 2 to Vue 3
// Original component: z-week-picker
export default {
    data() {
        return {
            value: '',
            dateFormat: '',
            splitStr: ' - '
        }
    },
    created() {
        this.init();
    },
    methods: {
        init: function (date) {
            this.change(this.formatDate(date))
        },
        /**
         * @return String
         * @description 获取日期 YYYY-MM-DD
         * */
        dateStr: function (date) {
            function set(n) {
                return n < 10 ? '0' + n : n + ''
            }

            return [date.getFullYear(), set(date.getMonth() + 1), set(date.getDate())].join('-')
        },

        /**
         *
         * @return Array
         * @description 格式化日期 ['YYYY-MM-DD', 'YYYY-MM-DD']
         * */
        formatDate: function (date) {
            if (date && typeof date === 'string') {
                date = date.replace(new RegExp('-', 'g'), '/')
            }
            var currDate = date ? new Date(date) : new Date();

            var day = {
                'Mon': 0, 'Tue': 1, 'Wed': 2, 'Thu': 3, 'Fri': 4, 'Sat': 5, 'Sun': 6,
            }[currDate.toString().split(' ')[0]];
            var mon = currDate;
            var sun = new Date();
            mon.setTime(mon.getTime() - 3600 * 1000 * 24 * day);//周一
            sun.setTime(mon.getTime() + 3600 * 1000 * 24 * 6);//周日
            return [
                this.dateStr(mon),
                this.dateStr(sun)
            ]
        },
        /**
         * @description 获取周一到周日的天数
         * @return Array
         * */
        getWeekDay(date){
            return date.toString().split(' ')[0];
        },
        dateArray: function (s_date) {
            function set(n) {
                return n < 10 ? '0' + n : n + ''
            }

            var currDate = new Date()
            let data = [];
            if (s_date && typeof s_date === 'string') {
                s_date = s_date.replace(new RegExp('-', 'g'), '/')
            }
            [0, 1, 2, 3, 4, 5, 6].forEach((i) => {
                const date = new Date(s_date);
                const day = {
                    'Mon': 0, 'Tue': 1, 'Wed': 2, 'Thu': 3, 'Fri': 4, 'Sat': 5, 'Sun': 6,
                }[this.getWeekDay(date)];
                date.setTime(date.getTime() - 3600 * 1000 * 24 * day)
                date.setTime(date.getTime() + 3600 * 1000 * 24 * i);

                const week = {
                    'Mon': $i18n('w.1'),
                    'Tue': $i18n('w.2'),
                    'Wed': $i18n('w.3'),
                    'Thu': $i18n('w.4'),
                    'Fri': $i18n('w.5'),
                    'Sat': $i18n('w.6'),
                    'Sun': $i18n('k1034'),
                }[this.getWeekDay(date)];
                data.push({
                    week: week,
                    weekValue: date.getDay(),
                    date: this.dateStr(date),
                    isCurrent: this.dateStr(date) === this.dateStr(currDate),
                    y: date.getFullYear(),
                    m: set(date.getMonth() + 1),
                    d: set(date.getDate())
                })
            })
            return data
        },
        /**
         * @description 判断是否今天
         * @return Boolean
         * */
        isCurrent: function (y, m, d) {
            var date = new Date();
            return !!(date.getFullYear() === y && (date.getMonth() + 1) === m && date.getDate() === d)
        },

        change: function (arr) {
            var str = arr.join(this.splitStr);
            this.value = str;
            this.dateFormat = str;
            this.startDate = arr[0];
            this.timer && clearTimeout(this.timer);
            this.timer = setTimeout(() => {
                this.$emit('change', {
                    value: str,
                    start: arr[0],
                    end: arr[1],
                    data: this.dateArray(this.startDate),
                    weekDate: arr
                })
            }, 200)
        },
        /** 日历变化*/
        weekChange: function (value) {
            this.change(this.formatDate(value))
        },
        /** 当前周*/
        current: function () {
            this.init()
        },
        /** 上一周*/
        prev: function () {
            var mon = this.value.split(this.splitStr)[0];
            if (mon && typeof mon === 'string') {
                mon = mon.replace(new RegExp('-', 'g'), '/')
            }
            mon = new Date(mon);
            this.change(this.formatDate(mon.setTime(mon.getTime() - 3600 * 1000 * 24)))
        },
        /** 下一周*/
        next: function () {
            var sun = this.value.split(this.splitStr)[1];
            if (sun && typeof sun === 'string') {
                sun = sun.replace(new RegExp('-', 'g'), '/')
            }
            sun = new Date(sun);
            this.change(this.formatDate(sun.setTime(sun.getTime() + 3600 * 1000 * 24)))
        },

    },
    template: `
          <el-date-picker
                v-model="value"
                type="week"
                size="mini"
                style="width:200px;margin: 0px 18px;"
                :format="dateFormat"
                value-format="yyyy-MM-dd"
                @change="weekChange"
                :picker-options="{'firstDayOfWeek': 1}"
                :clearable="false">
          </el-date-picker>
    `
};
</script>
