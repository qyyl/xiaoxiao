<script>
// Converted from Vue 2 to Vue 3
// Original component: tpo-result-pdf
export default {
    data(){
        return {
            data: {
                speaking: {score: 0, list: []},
                level: {1:1, 2:1, 3:1, 4: 1},
                levelPage1: [],
                levelPage2: [],
                levelPage3: [],
                sections: []
            },
            speakLevel: {
                1: '0-8',
                2: '10-15',
                3: '16-19',
                4: '20-24',
                5: '25-30'
            }
        }
    },
    methods: {
        init(data){
            this.data = data;
            this.$nextTick(() => {
                let pdfs = this.$refs.tpoPdf.getElementsByClassName('pdf-view'), pdfsLen = pdfs.length;
                for (let i = 0; i < pdfs.length; i++){
                    let el = pdfs[i].getElementsByClassName('page-number')
                    if(el && el[0]){
                        el[0].innerText = (i + 1) + '/' + pdfsLen
                    }
                    let con = pdfs[i].getElementsByClassName('pdf-view-top-con')
                    let h = $(con).height()
                    if((1023 - h) > 122){
                        this.data.qr = i
                    }
                }
            })
        },

        download(){
            return new Promise(async (resolve) => {
                const pdf = new PDF({
                    padding: [0,0,0,0],
                })
                let pdfs = this.$refs.tpoPdf.getElementsByClassName('pdf-view'), len = pdfs.length;
                for(let i = 0; i < len; i++){
                    const img = await pdf.htmlToImg(pdfs[i], {quality: 1, type: 'jpeg'})
                    pdf.doc.addImage(img, 'jpeg', 0, 0, pdf.width, pdf.height);
                    if(i < len - 1){
                        pdf.doc.addPage()
                    }
                }
                let name = [this.data.stuName, this.data.title].join('_')+".pdf"
                pdf.doc.save(name)
                resolve()
            })
        }
    },
    template: `
            <div ref="tpoPdf" class="tpo-result-pdf"  style="background: #f2f2f2;padding: 10px;">
                <pdf-view :padd="[50,60,50,60]">
                    <span style="position: absolute;top: 15px;left: 30px;font-size: 12px">{{data.date}}</span>
                    <div class="x-text-center xiao-margin-t-30">
                        <div class="top-pdf-blue x-title-bold xiao-font-18">{{data.title}}</div>
                    </div>
                    <div class="xiao-margin-t-30 letter-spacing-1 xiao-font-16 font-style-italic x-break-word-1">
                        <span class="top-pdf-black" style="display: inline">The purpose of this practice test is to help you prepare for the TOEFL.
                        Performance on this test is not necessarily a predictor of how you might
                        perform during an actual TOEFL administration because you are not taking
                        this test under regular testing conditions. However, you are encouraged to use
                        this practice test to get a better sense of the TOEFL content and format,
                        as well as receive scoring information on this preparation experience.</span> <span class="top-pdf-black x-title-bold"  style="display: inline">Scores
                        and information presented in this score report are for preparation use
                        only and are not official test scores.</span>
                    </div>
                    <div class="xiao-margin-t-10 top-pdf-black x-title-bold letter-spacing-1 xiao-font-16 font-style-italic">
                        The Speaking and Writing sections of this practice test are scored by automated scoring systems.
                    </div>
                    <div class="top-pdf-blue xiao-margin-t-20 xiao-font-22">Summary Analysis:</div>
                    <div class="x-flex-box">
                        <div>
                            <p class="top-pdf-black x-title-bold">Name:</p>
                            <p class="top-pdf-black x-title-bold" style="margin-top: 2px">Start Date:</p>
                            <p class="top-pdf-black x-title-bold" style="margin-top: 2px">End Date:</p>
                            <p class="top-pdf-black x-title-bold" style="margin-top: 2px">Total Score:</p>
                            <p class="top-pdf-black x-title-bold" style="margin-top: 2px">Timing Mode:</p>
                        </div>
                        <div class="xiao-margin-l-20">
                            <p class="top-pdf-black">{{data.stuName}}</p>
                            <p class="top-pdf-black" style="margin-top: 2px">{{data.doTimeStart}}</p>
                            <p class="top-pdf-black" style="margin-top: 2px">{{data.doTimeEnd}}</p>
                            <p class="top-pdf-black" style="margin-top: 2px">{{data.score}}</p>
                            <p class="top-pdf-black" style="margin-top: 2px">Timed</p>
                        </div>
                    </div>
                    <template v-if="data.sections.length">
                        <div class="top-pdf-blue xiao-margin-t-10 xiao-font-22">Reading and Listening</div>
                        <div class="letter-spacing-1 xiao-font-16 x-break-word-1">
                            Select a link in the Section column to review the questions for that section.
                            Select a link in the “% Correct" column to review all incorrect questions for the
                            section. If on the test customization page you selected the untimed version and
                            selected the "Guess" check box, select a link in the "% Guessed" column to
                            review all questions marked as quessed.
                        </div>
                        <table style="margin-top: 15px;width: 100%;border-spacing: 0;border: 1px solid #3d3d3d;border-collapse: collapse;">
                            <thead>
                                <th>Section</th>
                                <th><p> Total Number of</p><p>Correct Responses</p></th>
                                <th><p>%</p><p>Correct</p></th>
                                <th><p>Scaled Score</p></th>
                                <th><p>Total score</p></th>
                            </thead>
                            <tbody>
                                <tr v-for="item in data.sections">
                                    <td class="top-pdf-green x-title-bold">{{item.label}}</td>
                                    <td>{{item.correct}} of {{item.total}}</td>
                                    <td  class="top-pdf-green x-title-bold">{{item.accuracy}}%</td>
                                    <td>{{item.scaledScore}}</td>
                                    <td>{{item.totalScore}}</td>
                                </tr>
                            </tbody>
                        </table>
                    </template>
                    <template v-if="data.speaking.list.length">
                        <div class="top-pdf-blue xiao-margin-t-20 xiao-font-22">Speaking</div>
                        <div class="top-pdf-black xiao-font-16 x-break-word-1">
                            <span class="x-title-bold" style="display: inline">Important Notice:</span> Before retaking the Speaking Practice questions, please
                            review the following information to help ensure the technical quality of your
                            audio recording.
                        </div>
                        <div class="xiao-margin-t-20 top-pdf-black x-title-bold xiao-font-16">Suggestions for Improving the Audio Quality of your Recording:</div>
                        <ul class="xiao-margin-t-20 x-break-word-1" style="margin-left: 30px;list-style: disc;">
                            <li class="top-pdf-black xiao-font-16">
                                We recommend that you use a good quality headset (earphones with
                                attached microphone) when you use this product.
                            </li>
                            <li class="top-pdf-black xiao-font-16">
                                Check the connections between your headset and computer to be certain
                                the cables are properly connected for recording your voice.
                            </li>
                            <li class="top-pdf-black xiao-font-16">
                                Be sure that your microphone is properly positioned and adjusted to allow
                                for the best possible recording.
                            </li>
                            <li class="top-pdf-black xiao-font-16">Take the Speaking Practice questions in a quiet environment.</li>
                            <li class="top-pdf-black xiao-font-16">Speak directly into the microphone and at your normal speaking volume.</li>
                        </ul>
                    </template>
                    <div style="position: absolute;bottom: 15px;right: 30px;"><span class="top-pdf-black xiao-font-12 page-number"></span></div>
                </pdf-view>
                <pdf-view :padd="[15,60,20,60]">
                    <div class="pdf-view-top-con"> 
                        <table v-if="data.speaking.list.length" style="width: 100%;border-spacing: 0;border: 1px solid #3d3d3d;border-collapse: collapse;">
                            <thead>
                                <th style="width: 85px">Section</th>
                                <th style="width: 310px">Scaled Score</th>
                                <th style="width: 135px;">Scaled Score Range</th>
                            </thead>
                            <tbody>
                                <tr><td>Speaking</td><td>{{data.speaking.score}}</td> <td>{{speakLevel[data.speaking.level]}}</td></tr>
                                <tr v-for="item in data.speaking.list"><td>{{item.label}}</td><td><div class="top-pdf-blue x-title-bold" style="text-align: left;">{{item.qname}}</div></td> <td></td></tr>
                            </tbody>
                        </table>
                        <template v-if="data.writing.length">
                            <div class="top-pdf-blue xiao-margin-t-10 xiao-font-22">Writing</div>
                            <div class="letter-spacing-1 xiao-font-16 font-style-italic x-break-word-1" style="margin-top: -10px;">
                                Writing scores are produced by XiaoXiao automated scoring software only. On
                                the actual TOEFL test, human raters will evaluate writing responses.
                            </div>
                            <table style="width: 100%;border-spacing: 0;border: 1px solid #3d3d3d;border-collapse: collapse;">
                                <thead>
                                    <th style="text-align: left;width: 265px">Writing</th>
                                    <th style="width: 77px">Rating</th>
                                    <th style="width: 77px">Scaled Score</th>
                                </thead>
                                <tbody>
                                     <tr v-for="(item, i) in data.writing"><td style="text-align: left"><span class="top-pdf-green x-title-bold">{{item.label}}</span></td> <td>{{item.rating}}</td><td>{{ i === 0 ? item.totalScore : ''}}</td></tr>
                                </tbody>
                            </table>
                         </template>
                        <div class="top-pdf-blue xiao-margin-t-10 xiao-font-22">Feedback Analysis:</div>
                        <!--第一页需要放什么-->
                        <template v-for="key in data.levelPage1"> 
                            <top-result-pdf-feedback v-if="key == 1" name="Reading" :type="key" :level="data.level[key]"></top-result-pdf-feedback>
                            <top-result-pdf-feedback v-if="key == 2" name="Listening" :type="key" :level="data.level[key]"></top-result-pdf-feedback>
                            <top-result-pdf-feedback v-if="key == 3" name="Speaking" :type="key" :level="data.level[key]"></top-result-pdf-feedback>
                            <top-result-pdf-feedback v-if="key == 4" name="Writing" :type="key" :level="data.level[key]"></top-result-pdf-feedback>
                            <!--显示一半-->                        
                            <top-result-pdf-feedback1 v-if="key == '2.1'" name="Listening" :type="2" :level="data.level[2]" :num="1"></top-result-pdf-feedback1>
                            <top-result-pdf-feedback1 v-if="key == '3.1'" name="Speaking" :type="3" :level="data.level[3]" :num="1"></top-result-pdf-feedback1>
                            <top-result-pdf-feedback1 v-if="key == '4.1'" name="Writing" :type="4" :level="data.level[4]" :num="1"></top-result-pdf-feedback1>
                        </template>
                        <top-result-pdf-qr class="xiao-margin-t-30" v-if="data.qr === 1 && data.url" :url="data.url"></top-result-pdf-qr>
                        <div style="position: absolute;bottom: 15px;right: 30px;"><span class="top-pdf-black xiao-font-12 page-number"></span></div>
                    </div>
                </pdf-view>
                <pdf-view v-if="data.levelPage2.length || data.qr == 2" :padd="[5,60,20,60]" >
                    <div class="pdf-view-top-con"> 
                        <template v-for="key in data.levelPage2"> 
                            <top-result-pdf-feedback v-if="key == 2" name="Listening" :type="key" :level="data.level[key]"></top-result-pdf-feedback>
                            <top-result-pdf-feedback v-if="key == 3" name="Speaking" :type="key" :level="data.level[key]"></top-result-pdf-feedback>
                            <top-result-pdf-feedback v-if="key == 4" name="Writing" :type="key" :level="data.level[key]"></top-result-pdf-feedback>
                             <!--显示一半-->                        
                            <top-result-pdf-feedback1 v-if="key == '2.1'" name="Listening" :type="2" :level="data.level[2]" :num="1"></top-result-pdf-feedback1>
                            <top-result-pdf-feedback1 v-if="key == '3.1'" name="Speaking" :type="3" :level="data.level[3]" :num="1"></top-result-pdf-feedback1>
                            <top-result-pdf-feedback1 v-if="key == '4.1'" name="Writing" :type="4" :level="data.level[4]" :num="1"></top-result-pdf-feedback1>
                            <!--显示一半-->                        
                            <top-result-pdf-feedback1 v-if="key == '2.2'" name="Listening" :type="2" :level="data.level[2]" :num="2"></top-result-pdf-feedback1>
                            <top-result-pdf-feedback1 v-if="key == '3.2'" name="Speaking" :type="3" :level="data.level[3]" :num="2"></top-result-pdf-feedback1>
                            <top-result-pdf-feedback1 v-if="key == '4.2'" name="Writing" :type="4" :level="data.level[4]" :num="2"></top-result-pdf-feedback1>
                        </template>
                       <top-result-pdf-qr class="xiao-margin-t-30" v-if="data.qr === 2 && data.url" :url="data.url"></top-result-pdf-qr>
                       <div style="position: absolute;bottom: 15px;right: 30px;"><span class="top-pdf-black xiao-font-12 page-number"></span></div>
                   </div>
                </pdf-view>
                <pdf-view v-if="data.levelPage3.length > 0 || data.qr == 3" :padd="[5,60,20,60]">
                     <div class="pdf-view-top-con"> 
                        <template v-for="key in data.levelPage3"> 
                            <top-result-pdf-feedback v-if="key == 3" name="Speaking" :type="key" :level="data.level[key]"></top-result-pdf-feedback>
                            <top-result-pdf-feedback v-if="key == 4" name="Writing" :type="key" :level="data.level[key]"></top-result-pdf-feedback>
                            
                            <!--显示一半-->                        
                            <top-result-pdf-feedback1 v-if="key == '3.2'" name="Speaking" :type="3" :level="data.level[3]" :num="2"></top-result-pdf-feedback1>
                            <top-result-pdf-feedback1 v-if="key == '4.2'" name="Writing" :type="4" :level="data.level[4]" :num="2"></top-result-pdf-feedback1>
                        </template>
                       <top-result-pdf-qr class="xiao-margin-t-30" v-if="data.qr === 3 && data.url" :url="data.url"></top-result-pdf-qr>
                       <div style="position: absolute;bottom: 15px;right: 30px;"><span class="top-pdf-black xiao-font-12 page-number"></span></div>
                    </div>
                </pdf-view>
            </div>
        `
};
</script>
