<script>
// Converted from Vue 2 to Vue 3
// Original component: z-calendar
export default {
    props: ['type'],
    data(){
        return {
            date: '',
            year: '',
            month: '',
            day: '',
            data: [],
            today: '',
            week: [$i18n('w.1'),$i18n('w.2'),$i18n('w.3'),$i18n('w.4'),$i18n('w.5'),$i18n('w.6'),$i18n('w.7')],
            month:['January','February','March','April','May','June','July','August','September','October','November','December']
        }
    },
    created(){
        window.index = 0;
        this.getCurrentDay();
        this.current();
    },
    methods:{
        set(n){return n < 10 ? '0' + n : n + ''},
        //判断是否闰年
        isLeapYear(year){
            return (year % 400 === 0) || (year % 100 !== 0 && year % 4 === 0);
        },
        //获得每个月的日期有多少，注意 month - [0-11]
        getMonthCount(year, month){
            var arr = [
                31, null, 31, 30,
                31, 30, 31, 31,
                30, 31, 30, 31
            ];
            var count = arr[month] || (this.isLeapYear(year) ? 29 : 28);
            return Array.from(new Array(count), function (item, value) {return value + 1});
        },
        // 3.获得某年某月的 1号 是星期几，这里要注意的是 JS 的 API-getDay() 是从 [日-六](0-6)，返回 number
        getWeekday(year, month){
            var date = new Date(year, month, 1);
            return date.getDay();
        },
        // 4.获得上个月的天数
        getPreMonthCount (year, month){
            if (month === 0) {
                return this.getMonthCount(year - 1, 11);
            } else {
                return this.getMonthCount(year, month - 1);
            }
        },
        // 5.获得下个月的天数
        getNextMonthCount (year, month){
            if (month === 11) {
                return this.getMonthCount(year + 1, 0);
            } else {
                return this.getMonthCount(year, month + 1);
            }
        },
        init(year, month, day){
            if (typeof year === 'undefined' && typeof month === 'undefined' && typeof day === 'undefined') {
                var nowDate = new Date();
                year = nowDate.getFullYear();
                month = nowDate.getMonth();
                day = nowDate.getDate();
            }else{
                month = month - 1;
            }
            var res = [];
            var currentMonth = this.getMonthCount(year, month);
            var whereMonday = this.getWeekday(year, month);
            if (whereMonday === 0) {
                whereMonday = 7
            }
            whereMonday -= 1;
            var preMonth = this.getPreMonthCount(year, month);
            var nextMonth = this.getNextMonthCount(year, month);
            var preArr = whereMonday === 0 ? [] : preMonth.slice(-1 * whereMonday);
            var nextArr = nextMonth.slice(0, 42 - currentMonth.length - whereMonday);
            this.creatObj(res, preArr, 'prev');
            this.creatObj(res, currentMonth, 'current');
            this.creatObj(res, nextArr, 'next');
            var data = [];
            for (var i = 0, len = res.length; i < len; i += 7) {
                data.push(res.slice(i, i + 7));
            }
            return data
        },
        creatObj(arr, source, field){
            source.forEach(function (day) {
                var o = {
                    type: field,
                    day: day,
                    date:  ''
                };

                if(field === 'prev'){
                    var m = parseInt(this.month) - 1;
                    var y = parseInt(this.year)
                    if(m <= 0){
                        m = 12
                        y -= 1;
                    }
                    o.date = this.set(y) + '-' + this.set(m) + '-' + this.set(day)
                }else if(field === 'next'){
                    var m = parseInt(this.month) + 1;
                    var y = parseInt(this.year)
                    if(m > 12){
                        m = 1;
                        y += 1;
                    }
                    o.date = this.set(y) + '-' + this.set(m) + '-' + this.set(day)
                }else{
                    o.date = this.year + '-' + this.month + '-' + this.set(day)
                }

                arr.push(o)
            }.bind(this))
            return arr
        },
        getCurrentDay(){
            var date = new Date();
            var Y = date.getFullYear();
            var M = this.set(date.getMonth() + 1);
            var D = this.set(date.getDate());
            this.Y = parseInt(Y);
            this.M = parseInt(M);
            this.D = parseInt(D);
            this.today = this.set(parseInt(Y)) + '-' + this.set(parseInt(M)) + '-' + this.set(parseInt(D));
        },
        setValue(date){
            this.date = date;
            var arr = date.split('-');
            this.year = arr[0];
            this.month = arr[1];
            this.day = arr[2];
            this.data = this.init(parseInt(this.year), parseInt(this.month), parseInt(this.day))
        },
        current(){
            this.getCurrentDay();
            this.setValue(this.set(parseInt(this.Y)) + '-' + this.set(parseInt(this.M)) + '-' + this.set(parseInt(this.D)))
            this.$emit('change', {type: 'next', date: this.date, month: this.month, year: this.year, day: this.day, data: this.data})

        },
        next(){
            var m = ++this.M;
            var y = this.Y;
            if(m > 12 ){
                m = 1;
                y++
            }
            this.Y = y;
            this.M = m;
            this.setValue(this.set(this.Y)+ '-' + this.set(this.M)+ '-' + this.set(this.D))
            this.$emit('change', {type: 'next', date: this.date, month: this.month, year: this.year, day: this.day, data: this.data})
        },
        prev(){
            var m = --this.M;
            var y = this.Y;
            if(m < 1){
                m = 12;
                y--
            }
            this.Y = y;
            this.M = m;
            this.setValue(this.set(this.Y)+ '-' + this.set(this.M)+ '-' + this.set(this.D))
            this.$emit('change', {type: 'next', date: this.date, month: this.month, year: this.year, day: this.day, data: this.data})

        }
    },
    template: `<div class="z-table-box">
                    <div class="schedule-header">
                        <slot name="dateHead" slot-scope="{date}" :date="date">
                            <slot name="left"></slot>
                            <span class="sch-time x-title-bold">{{date.split('-')[0]}} - {{date.split('-')[1]}}</span>
                            <div  style="float: right"><slot name="right"></slot></div>
                            <el-button-group style="float: right">
                              <el-button size="mini" @click="prev"><slot name="prev">{{$t('m.prev')}}</slot></el-button>
                              <el-button size="mini" @click="current"><slot name="current">{{$t('m.curr')}}</slot></el-button>
                              <el-button size="mini" @click="next"><slot name="next">{{$t('m.next')}}</slot></el-button>
                            </el-button-group>
                        </slot>
                    </div>
                    <div class="z-table">
                            <div class="z-tr">
                                 <div class="z-th" v-for="name in week">{{name}}</div>
                            </div>
                            <template v-for="arr in data">
                                <div class="z-tr" v-if="type == 1 ? (arr[0].type == 'current' || arr[arr.length - 1].type == 'current') : 1">
                                    <div class="z-td" v-for="item in arr" :class="item.type">
                                        <div class="z-day" v-if="type == 1">
                                            <span v-if="today === item.date" class="z-today">{{$t('k457')}}</span>
                                            <span v-else-if="item.type == 'current'">{{item.day}}</span>
                                        </div>
                                        <div class="z-day" v-else>
                                            <span v-if="today === item.date" class="z-today">{{$t('k457')}}</span>
                                            <span v-else>{{item.day}}</span>
                                        </div>
                                        <slot
                                             name="dateCell"
                                              slot-scope="{date, data}"
                                              :data="{
                                                  year: year,
                                                  month: month,
                                                  day: item.day,
                                                  today: today,
                                                  isToday: today === item.date,
                                                  date: item.date,
                                                  type: item.type,
                                              }"
                                              :date="item.date"
                                        >
                                        </slot>
                                    </div>
                               </div>
                            </template>
                    </div>
               </div>`
};
</script>
