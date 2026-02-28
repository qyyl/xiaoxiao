<script>
// Converted from Vue 2 to Vue 3
// Original component: sat-result-pdf
export default {
    data(){
        return {
            editBase64:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAclJREFUWEfVlzEvBUEQx3/XUqi0QggJiUahUZBo6BReIjRaBVEoVPgKJCqFRgidRkKBTucDECRUiOiIys3LbvKy9m73du88trm73O78fzM7OzeX0OSRNFmfLIAWoA9oiwB8Bu6AzzwbNoBlYBVojxDXSx+AJeA4y5YJMAxcAdvAGfAeAdEDTAHdwAjwarNlAuwANWAQEPrY0QncA/PArg/AuZo0FqvcsF5sXqbP6yEA08BhAIxE8UitExsvwAUg9wtqi+vvzS2wRWA0AEDEzKGdEWG5r0P6AATo54qLsERVIJLfALB5LgASiZoLYBJY8QiBZLnt1DSKi+eSiGta3DcHrNlrQNnmOMV9ATwC4NzzH57rFa4tqFS8igh4hb3RqzIjUFi8zAgEiZcF4BKXBLwB9kK+Ba4kdInLeinvUpo3qgC4Vt5Zi4wSrBTgKwWYTSvbgFnhjM9xJRGQlk36Pj3qtd0S5qh+IC8HpH3rAJ6AR3W1za8MwJWg+v3/AtgC5oBe1Ub5epk1TzelM8CBzzHU53ofOI3sjIeAcaCrSFsukBPAJiB9fey4BRaBkyxDWb9mrWnf1g/INXS8qSL1kWfgz/6chnpdeN03QnaIIVXAHowAAAAASUVORK5CYII=',
            data: {
                sectionScore: [],
                scoreDetail: {sectionScore: []},
                Knowledges: [],
                Knowledges_other: [],
                isFooterNext: false,
                otherLastIsShowFooter: true, //是否在知识点最后一页显示footer
            }
        }
    },
    methods: {
        init(data){
            this.data = data;
            if(this.data.Knowledges.length){
                this.initKnowledges()
            }
            this.$nextTick(() => {
                this.initQrCode()
            })
        },
        initKnowledges(){
            let limit = 6, min_max = 7, Knowledges = z_JSON(this.data.Knowledges);
            let Knowledges_8 = [], Knowledges_other = [], isFooterNext = false;
            //检测每个section的知识点是的超过
            let has = false
            Knowledges.forEach((item) => {
                if(item.Knowledges.length > limit){
                    has = true
                    isFooterNext = true
                }
            })
            if(has){
                Knowledges.forEach((item) => {
                    let f_Knowledges = [], o_Knowledges = [];
                    item.Knowledges.forEach((citem, i) => {
                        if(i < min_max){
                            f_Knowledges.push(citem)
                        }else{
                            o_Knowledges.push(citem)
                        }
                    })
                    if(f_Knowledges.length){
                        Knowledges_8.push(Object.assign({}, item, {
                            Knowledges: f_Knowledges
                        }))
                    }
                    if(o_Knowledges.length){
                        Knowledges_other.push(Object.assign({}, item, {
                            Knowledges: o_Knowledges
                        }))
                    }
                })
            }else{
                Knowledges_8 = Knowledges;
            }
            this.data.Knowledges = Knowledges_8;
            let Knowledges_other_list = []
            this.splitOtherArr(Knowledges_other, Knowledges_other_list);
            this.data.Knowledges_other = Knowledges_other_list;
            this.data.isFooterNext = isFooterNext;
            //检测是否在知识点最后一页显示footer
            let otherLastIsShowFooter = true, lastItemList = Knowledges_other_list[Knowledges_other_list.length - 1];
            lastItemList.forEach(item => {
                if(item.Knowledges.length >= 14){
                    otherLastIsShowFooter = false
                }
            })
            this.data.otherLastIsShowFooter = otherLastIsShowFooter;
        },
        splitOtherArr(list, data){
            let o = this.split(list)
            data.push(o.list_20)
            if(o.list_other.length){
                this.splitOtherArr(o.list_other, data)
            }
        },
        split(list){
            let other_max = 15, Knowledges_20 = [], Knowledges_other = [];
            list.forEach((item) => {
                let f_Knowledges = [], o_Knowledges = [];
                item.Knowledges.forEach((citem, i) => {
                    if(i < other_max){
                        f_Knowledges.push(citem)
                    }else{
                        o_Knowledges.push(citem)
                    }
                })
                if(f_Knowledges.length){
                    Knowledges_20.push(Object.assign({}, item, {
                        Knowledges: f_Knowledges
                    }))
                }
                if(o_Knowledges.length){
                    Knowledges_other.push(Object.assign({}, item, {
                        Knowledges: o_Knowledges
                    }))
                }
            })
            return {
                list_20: Knowledges_20,
                list_other: Knowledges_other
            }
        },
        initQrCode(){
            let url = this.data.url;
            const qrCode = document.getElementById("sat-pdf-qrcode");
            qrCode.innerHTML = '';
            new window.QRCode(qrCode, {
                text: url,
                width: 128,
                height: 128,
                colorDark : "#000000",
                colorLight : "#ffffff"
            },20);
        },
        download(){
            return new Promise(async (resolve) => {
                const pdf = new PDF({
                    padding: [0,0,0,0],
                })
                let pdfs = this.$refs.satResultPdf.getElementsByClassName('pdf-view'), len = pdfs.length;
                for(let i = 0; i < len; i++){
                    const img = await pdf.htmlToImg(pdfs[i], {quality: 1, type: 'jpeg'})
                    pdf.doc.addImage(img, 'jpeg', 0, 0, pdf.width, pdf.height);
                    if(i < len - 1){
                        pdf.doc.addPage()
                    }
                }
                let name = [this.data.stuName, this.data.title].join('_')
                pdf.doc.save(name + '.pdf')
                resolve()
            })
        }
    },
    template: `
            <div ref="satResultPdf" style="background: #f2f2f2;padding: 10px;"> 
               <pdf-view :padd="[30,40,30,40]">
                    <div class="sat-result-pdf xiao-height-100 x-flex-box x-flex-column ">
                        <div class="x-flex-box x-flex-between x-flex-center">
                            <div> 
                                <p style="font-size: 30px;font-weight: 600">Your Practice</p>
                                <p style="font-size: 30px;font-weight: 600;line-height: 20px;">Score Report</p>
                            </div>
                            <div class="x-text-right">
                               <div>Name: <span class="x-title-bold">{{data.stuName}}</span></div>
                            </div>
                        </div>
    
                        <div class="xiao-border-1 xiao-border-r-10 x-flex-1 xiao-margin-t-30 xiao-border-color-1">
                            <div class="x-flex-box x-flex-between xiao-border-b xiao-padding-10">
                                <span class="x-title-bold xiao-font-18 xiao-margin-r-30">{{data.title}}</span>
                                <span class="xiao-font-18 xiao-color-1 x-title-bold" style="white-space: nowrap;">{{data.date}}</span>
                            </div>
                            <div class="xiao-border-b x-flex-box" style="height: 250px">
                                <div class="xiao-border-r xiao-padding-10" style="width: 175px">
                                    <div> 
                                        <div class="x-title-bold xiao-font-18">TOTAL SCORE</div>
                                        <div class="x-title-bold x-text-center" style="font-size: 48px">{{data.score}}</div>
                                        <div class="xiao-font-11"><span class="x-title-bold">Score Range</span>: {{data.sectionScore.length == 1 ? '200-800' : '400-1600'}}</div>
                                    </div>
                                    <p style="height: 1px;border-bottom: 1px dashed rgb(225 225 225);margin: 15px 0;"></p>
                                    <div> 
                                        <div class="x-title-bold xiao-font-12">Score Range:</div>
                                        <div class="xiao-font-12">This range reflects the</div>
                                        <div class="xiao-font-12">minimum and maximum</div>
                                        <div class="xiao-font-12">total score you</div>
                                        <div class="xiao-font-12">can get with this</div>
                                        <div class="xiao-font-12">assessment.</div>
                                    </div>
                                </div>
                                <div class="xiao-border-r x-flex-box x-flex-column" style="width: 240px;padding: 10px 10px">
                                     <div class="x-title-bold xiao-font-16">SECTION SCORES</div>
                                     <div class="x-flex-box x-flex-column" style="justify-content: space-around;height: 181px">
                                        <template  v-for="(item, i) in data.sectionScore">
                                             <div class="sat-pdf-section-item">
                                                 <div class="x-title-bold xiao-font-12">{{item.label}}</div>
                                                 <div class="x-flex-box x-flex-center">
                                                    <div class="x-title-bold" style="font-size: 35px">{{item.score}}</div>
                                                    <span style="display: inline-block;height: 20px;width: 1px;background: #dbdbdb;margin: 0 10px"></span>
                                                    <div>
                                                        <div class="x-title-bold xiao-font-12">Score Range:</div>
                                                        <div class="xiao-font-12">{{item.scoreRange}}</div>
                                                    </div>
                                                 </div>
                                             </div>
                                             <p v-if="i < (data.sectionScore || []).length - 1" style="height:1px;border-bottom: 1px dashed rgb(225 225 225)"></p>
                                         </template>
                                     </div>
                                </div>
                                <div class="xiao-padding-10" style="width: 316px;padding-right: 15px">
                                       <div class="x-title-bold xiao-font-16">SCORE DETAILS</div>
                                       <div class="x-flex-box x-flex-column x-flex-between xiao-margin-t-10">
                                            <div>
                                                <div class="x-title-bold xiao-font-12">Questions Overview</div>
                                                <div class="x-flex-box x-flex-center">
                                                    <div class="x-title-bold x-white-space" style="font-size: 40px;">{{data.scoreDetail.correct}}</div>
                                                    <span style="display: inline-block;height: 20px;width: 1px;background: #dbdbdb;margin: 0 15px"></span>
                                                    <div>
                                                        <p class="xiao-font-12 x-title-bold">Correct</p>
                                                        <p class="xiao-font-12 x-title-bold x-white-space">Answers</p>
                                                    </div>
                                                    <span style="display: inline-block;height: 20px;width: 1px;background: #dbdbdb;margin: 0 15px"></span>
                                                    <div>
                                                        <p class="xiao-font-12 x-title-bold x-white-space">Total Questions: {{data.scoreDetail.total}}</p>
                                                        <p class="xiao-font-12 x-title-bold x-white-space">Total Incorrect: {{data.scoreDetail.incorrect}}</p>
                                                    </div>
                                                 </div>
                                            </div>
                                            <p style="height:1px;border-bottom: 1px dashed rgb(225 225 225);margin: 17px 0;"></p>
                                            <div class="x-flex-box x-flex-between xiao-margin-t-10" style>
                                                <template v-for="item in data.scoreDetail.sectionScore">
                                                    <div>
                                                        <div class="x-title-bold xiao-font-11" style="white-space: pre-wrap;">{{item.label}}</div>
                                                        <div class="x-flex-box x-flex-between x-flex-center xiao-margin-t-10">
                                                           <div class="x-title-bold x-white-space" style="font-size: 30px">{{item.correct}}</div>
                                                            <span style="display: inline-block;height: 20px;width: 1px;background: #dbdbdb;margin: 0 5px"></span>
                                                            <div>
                                                                <p class="xiao-font-12 x-title-bold x-white-space">Correct</p>
                                                                <p class="xiao-font-12 x-title-bold x-white-space">Answers</p>
                                                            </div>
                                                        </div>
                                                        <div class="xiao-font-11 xiao-margin-t-5 x-title-bold x-white-space" style="white-space: pre-wrap;">Total Questions: {{item.total}}</div>
                                                        <div class="xiao-font-11 x-title-bold x-white-space" style="white-space: pre-wrap;">
                                                            <span>Incorrect Answers: </span><span>{{item.incorrect}}</span>
                                                        </div>
                                                    </div>
                                                </template>
                                            </div>
                                       </div>
                                </div>
                            </div>
                            <div class="xiao-padding-10">
                                <div class="x-title-bold xiao-font-16" v-if="data.Knowledges.length">KNOWLEDGE AND SKILLS</div>
                                <p class="xiao-font-12 xiao-margin-t-5" v-if="data.Knowledges.length">View your performance across the {{data.Knowledges.length * 4}} content domains measured on the SAT</p>
                                 <div class="x-flex-box xiao-margin-t-20 x-flex-between">
                                       <template v-for="(item, i) in data.Knowledges">
                                            <div style="width: 300px">
                                                <div class="x-title-bold xiao-font-14 xiao-margin-t-5" style="word-break: break-word;">{{item.label}}</div>
                                                <div class="xiao-margin-b-10" v-for="citem in item.Knowledges">
                                                    <p class="x-title-bold xiao-font-12 xiao-margin-t-10" style="word-break: break-word;">{{citem.name}}</p>
                                                    <p class="xiao-font-12">({{citem.proportion}}% of test section, {{citem.mixCount}} questions)</p>
                                                    <pdf-level :value="citem.level" class="xiao-margin-t-10"></pdf-level>
                                                </div>
                                           </div>
                                       </template>
                                 </div>
                            </div>
                        </div>
                        <div class="xiao-border-1 xiao-border-r-10 xiao-margin-t-25 xiao-border-color-1 x-flex-box x-flex-box x-flex-center x-flex-between" style="height: 100px;margin-bottom: 40px;">
                             <div style="margin-left: 15px;margin-right: 15px"> 
                                  <span style="border: 1px solid #000000;border-radius: 50%;width: 42px;height: 42px;display: flex;align-items: center;  justify-content: center;"> 
                                    <img :src="editBase64" style="width: 24px">
                                  </span>
                             </div>
                             <div style="padding: 10px 0;flex: 1">
                                <div class="x-title-bold">To view the exam details, scan the QR code.</div>
                             </div>
                             <div class="xiao-border-l" style="width: 100px;height: 100px;display: flex;justify-content: center;align-items: center">
                                <div id="sat-pdf-qrcode" style="width: 76px;height: 76px;"></div>
                             </div>
                        </div>
                    </div>
                </pdf-view>
            </div>
        `
};
</script>
