<script>
// Converted from Vue 2 to Vue 3
// Original component: audio-cut
export default {
    props: ['src', 'list'],
    data() {
        return {
            content: '',
            cutList: [],
            selectIndex: -1,
            isLoading: false,
            is_play: false,
            is_region: false,
            region_disabled: true,
            region_disabled_over: true,
            region_s: '0:00:000',
            region_e: '0:00:000',
            duration: '00:00',
            currentTime: '00:00'
        }
    },
    mounted() {
        this.setData(this.list)
    },
    methods: {
        init(){
            return this.WaveSurferInit();
        },
        formatTime(cursorTime) {
            cursorTime = isNaN(cursorTime) ? 0 : cursorTime || 0;
            return [cursorTime].map(time =>
                [
                    Math.floor((time % 3600) / 60), // minutes
                    ('00' + Math.floor(time % 60)).slice(-2), // seconds
                    ('000' + Math.floor((time % 1) * 1000)).slice(-3) // milliseconds
                ].join(':')
            )[0];
        },
        timeToSecend(time){
            let l = time.split(':')
            let m = l[0] * 1;
            let s = l[1] * 1;
            let ss = l[2] * 1;
            return ((m * 60 * 1000) + (s * 1000) + ss) / 1000
        },
        WaveSurferInit(){
            return new Promise((resolve, reject) => {
                if(!WaveSurfer){
                    console.error(new Error('请引入WaveSurfer'))
                    return reject()
                }
                if(this.$refs.waveform){
                    this.$refs.waveform.innerHTML = '';
                }
                let wavesurfer = this.wavesurfer = WaveSurfer.create({
                    container: '#waveform',
                    progressColor: '#3381FC',
                    backgroundColor: '#fff',
                    cursorColor: '#3381FC',
                    waveColor: '#a0cfff96',
                    barWidth: 3,
                    barRadius: 3,
                    cursorWidth: 1,
                    height: 150,
                    barGap: 3,
                    loopSelection: true,
                    plugins: [
                        WaveSurfer.regions.create({
                            regions: [],
                            dragSelection: false
                        }),
                        WaveSurfer.cursor.create({
                            showTime: true,
                            opacity: 1,
                            customShowTimeStyle: {
                                'background-color': '#000',
                                color: '#fff',
                                padding: '2px',
                                'font-size': '10px'
                            }
                        }),
                        WaveSurfer.markers.create({
                            markers: []
                        })
                    ]
                });

                if(this.src){
                    this.isLoading = true;
                    let src = this.src;
                    if (src.indexOf('https') < 0) src = src.replace(/http/, 'https');
                    wavesurfer.load(src);
                }else{
                    this.$message.error($i18n('k1460'))
                }
                wavesurfer.on('error', () => {
                    reject()
                });
                wavesurfer.on('ready', () => {
                    this.isLoading = false;
                    this.duration = this.formatTime(wavesurfer.getDuration())
                    resolve()
                });

                wavesurfer.on('pause',  () => {
                    this.is_play = false;
                })

                wavesurfer.on('play',  () => {
                    this.is_play = true;
                })

                wavesurfer.on('audioprocess', () => {
                    this.currentTime = this.formatTime(wavesurfer.getCurrentTime())
                });

                wavesurfer.on('region-click', function (region) {
                    wavesurfer.play(region.start);
                    wavesurfer.pause();
                    setTimeout(() => {
                        region.playLoop()
                    }, 20)
                });
                wavesurfer.on('region-update-end',  (region) => {
                    this.region_s = this.formatTime(region.start);
                    this.region_e = this.formatTime(region.end);
                    this.wavesurfer.clearMarkers();
                    this.markA(region.start)
                    this.markB(region.end);
                    if(this.is_play && this.wavesurfer.getCurrentTime() >= region.end){
                        this.regionPlay();
                    }
                });
                wavesurfer.on('region-play',  () => {
                    this.is_play = true
                });
            })
        },
        playPause(){
            if(this.is_play){
                this.wavesurfer.pause();
            }else{
                this.wavesurfer.play();
            }
        },
        pause(){
            this.wavesurfer.pause();
        },
        markA(time){
            this.wavesurfer.addMarker({
                time: time,
                label: 'A',
                color: 'red',
                position: 'bottom'
            })
        },
        markB(time){
            this.wavesurfer.addMarker({
                time: time,
                label: 'B',
                color: 'red',
                position: 'bottom'
            })
        },
        addRegion(s, e){
            this.wavesurfer.clearRegions();
            this.wavesurfer.addRegion({
                start: s,
                end: e,
                loop: true,
                color: 'rgb(67 83 255 / 20%)',
                minLength: 1
            })
        },
        regionPlay(){
            let region = Object.values(this.wavesurfer.regions.list)[0];
            if(region){
                setTimeout(() => {
                    region.playLoop()
                }, 20)
            }
        },
        regionStart(){
            let e = this.wavesurfer.markers.markers[1];
            this.wavesurfer.clearMarkers();
            let st = this.wavesurfer.getCurrentTime()
            this.markA(st);
            this.region_s = this.formatTime(st);
            if(e){
                this.markB(e.time);
                this.addRegion(st, e.time)
                this.region_e = this.formatTime(e.time);
                if(this.is_play){
                    this.regionPlay();
                }
            }
        },
        regionEnd(){
            let s = this.wavesurfer.markers.markers[0];
            let time = this.wavesurfer.getCurrentTime()
            if(!s){
                return this.$message.error($i18n('k1461'))
            }
            if(s.time >= time){
                return this.$message.error($i18n('k1462'))
            }
            this.wavesurfer.clearMarkers();
            this.markA(s.time);
            this.region_s = this.formatTime(s.time);
            this.markB(time)
            let e = this.wavesurfer.markers.markers[1];
            this.addRegion(s.time, e.time)
            this.region_e = this.formatTime(e.time);
            this.is_region = true
            this.region_disabled = false;

            if(this.is_play){
                this.regionPlay();
            }
            this.region_disabled_over = !this.content || this.region_disabled;
        },
        delRegion(){
            this.wavesurfer.clearRegions();
            this.wavesurfer.clearMarkers();
            this.region_disabled = true
            this.region_disabled_over = true
            this.is_region = false
        },
        regionLeft(v){
            let region = Object.values(this.wavesurfer.regions.list)[0];
            if(region){
                region.onResize(v, 'start');
                this.region_s = this.formatTime(region.start);
                this.wavesurfer.clearMarkers();
                this.markA(region.start)
                this.markB(region.end);
            }
        },
        regionRight(v){
            let region = Object.values(this.wavesurfer.regions.list)[0];
            if(region){
                region.onResize(v, 'end');
                this.region_e = this.formatTime(region.end)

                this.wavesurfer.clearMarkers();
                this.markA(region.start)
                this.markB(region.end);
            }
        },
        region_s_blur(){
            let region = Object.values(this.wavesurfer.regions.list)[0];
            let v = this.timeToSecend(this.region_s);
            if(region){
                let s = region.start;
                let e = region.end;
                this.regionLeft(v - s)
                if(v >= e){
                    this.region_s = this.formatTime(e - 1);
                }
            }
        },
        region_e_blur(){
            let v = this.timeToSecend(this.region_e);
            let region = Object.values(this.wavesurfer.regions.list)[0];
            if(region){
                let s = region.start;
                let e = region.end;
                this.regionRight(v - e)
                if(v <= s){
                    this.region_e = this.formatTime(s + 1);
                }
            }
        },
        //完成断句
        onCutOver(t) {
            let region = Object.values(this.wavesurfer.regions.list)[0];
            if(!region){
                return
            }
            let lengthTime = 0;
            if(typeof(region.end) === 'number' && typeof(region.start) === 'number' && region.end > region.start){
                lengthTime = (region.end - region.start).toFixed(1)
            }else{
                lengthTime = '0'
            }
            let item = {
                start: region.start || 0,
                startStr: this.formatTime(region.start),
                end: region.end || 0,
                endStr: this.formatTime(region.end),
                lengthTime: lengthTime,
                text: this.content
            }
            if (this.selectItem) {
                this.cutList[this.selectIndex] = item;
                this.wavesurfer.clearRegions();
                this.$forceUpdate();
            } else {
                this.cutList.push(item);
            }

            this.pause()
            this.content = null;
            this.selectItem = null;
            this.selectIndex = -1;
            //完成后需要对区域和标签做处理
            this.wavesurfer.clearRegions();
            this.wavesurfer.clearMarkers();

            if(t === 1){
                this.region_s = ''
                this.region_e = ''
            }else{
                this.markA(region.end)
                this.region_s = this.formatTime(region.end);
                this.region_e = ''
                this.region_disabled = true
            }
        },
        select(item, i) {
            this.selectItem = item;
            this.selectIndex = i;
            this.content = item.text;
            this.region_s = item.startStr;
            this.region_e = item.endStr;
            this.region_disabled = false
            this.region_disabled_over = false
            this.is_region = true
            this.wavesurfer.clearMarkers();
            this.addRegion(item.start, item.end)
            this.markA(item.start)
            this.markB(item.end);
            if(this.is_play){
                this.regionPlay()
            }
        },
        setData(list) {
            this.cutList = list.map(item => {
                item.startStr = this.formatTime(item.start)
                item.endStr = this.formatTime(item.end)
                return item
            });
        },
        getData() {
            return JSON.parse(JSON.stringify(this.cutList))
        },
        onDel(i) {
            this.$confirm($i18n('k342'), $i18n('k189'), {
                type: 'warning'
            }).then(() => {
                this.cutList.splice(i, 1);
            }).catch(() => {

            })
        },
        clear(){
            this.cutList = [];
            this.cancelEdit()
        },
        cancelEdit(){
            this.wavesurfer.clearRegions();
            this.wavesurfer.clearMarkers();
            this.wavesurfer.pause();
            this.is_play = false
            this.is_region = false
            this.selectItem = null;
            this.selectIndex = -1;
            this.content = '';
            this.region_s = '';
            this.region_e = '';
            this.region_disabled = true
            this.region_disabled_over = true
        },
        reset(){
            this.wavesurfer.clearRegions();
            this.wavesurfer.clearMarkers();
            this.region_s = '';
            this.region_e = '';
        }
    },
    watch: {
        content(){
            this.region_disabled_over = !this.content || this.region_disabled;
        }
    },
    template: `<div class="audio-cut-view" v-loading="isLoading">
                    <div class="audio-cut-left" >
                        <empty-view v-if="cutList.length === 0">{{$t('k1463')}}</empty-view>
                        <div class="audio-cut-left-view scrollbar" >
                            <template v-for="(item, i) in cutList">
                             <div class="audio-cut-item" :class="{active: i === selectIndex}" @click.stop="select(item, i)">
                                <h4 class="time x-flex-box x-flex-center x-flex-between"><span>{{$t('k1408').replace('###', i + 1) }}：{{item.startStr}} - {{item.endStr}}</span> <i class="el-icon-delete x-color-red x-title-20 x-title-400" @click.stop="onDel(i)"></i></h4>
                                <p>{{$t('k1464')}}{{item.lengthTime}}</p>
                                <p>{{$t('k1465')}}{{item.text}}</p>
                             </div>
                            </template>
                        </div>
                    </div>
                    <div class="audio-cut-right">
                         <p class="x-title-14 x-color-1 x-text-center x-margin-top-11" style="margin-bottom: 8px;">{{currentTime}}/{{duration}}</p>
                         <div ref="waveform" id="waveform" class="x-border-bottom"></div>
                         <div class="audio-cut-tool x-padding-20">
                             <el-button size="small" type="primary" @click="playPause">{{is_play ? $t('k1246') : $t('k1247')}}</el-button>
                             <el-button size="small" type="primary" @click="regionStart">{{$t('k1466')}}</el-button>
                             <el-button size="small" type="primary" @click="regionEnd">{{$t('k1467')}}</el-button>
                            <el-button-group style="margin-left: 10px;">
                              <el-button size="small" type="primary" :disabled="region_disabled">A</el-button>
                              <el-button size="small" type="primary" :disabled="region_disabled" @click="regionLeft(0.05)">+0.05s</el-button>
                              <el-button size="small" type="primary" :disabled="region_disabled" @click="regionLeft(-0.05)">-0.05s</el-button>
                            </el-button-group>
                            <el-button-group style="margin-left: 10px;">
                              <el-button size="small" type="primary" :disabled="region_disabled">B</el-button>
                              <el-button size="small" type="primary" :disabled="region_disabled" @click="regionRight(0.05)">+0.05s</el-button>
                              <el-button size="small" type="primary" :disabled="region_disabled" @click="regionRight(-0.05)">-0.05s</el-button>
                            </el-button-group>
                             <div class="x-margin-top-20">
                                  <span class="x-title-14 x-color-1">{{$t('k1468')}} </span>
                                  <p class="x-margin-top-14">
                                    <el-input  v-model="region_s" style="width:85px" @blur="region_s_blur"></el-input> ~
                                    <el-input  v-model="region_e" style="width:85px" @blur="region_e_blur"></el-input>
                                  </p>
                              </div>
                             <div class="x-margin-top-20">
                                <p class="x-title-14 x-color-1">{{$t('k1469')}}</p>
                                <el-input class="audio-cut-radius" type="textarea" :rows="5" :placeholder="$t('k1470')" v-model="content" style="margin: 14px 0 20px"></el-input>
                             </div>
                            <el-button v-if="selectIndex == -1"  class="audio-cut-radius" size="small" type="primary"  @click="onCutOver" :disabled="region_disabled_over">{{$t('k1471')}}</el-button>
                            <el-button v-if="selectIndex != -1"  class="audio-cut-radius" size="small" type="primary"  @click="onCutOver(1)" :disabled="region_disabled_over">{{$t('k1472')}}</el-button>
                            <el-button v-if="selectIndex != -1" size="small" class="audio-cut-radius" type="danger"  @click="cancelEdit">{{$t('k1473')}}</el-button>
                         </div>
                    </div>
               </div>`
};
</script>
