<script>
// Converted from Vue 2 to Vue 3
// Original component: top-result-pdf-feedback1
export default {
    props: ['name','level', 'type', 'num'],//num = 1 上半部分  num = 2 下半部分
    data(){
        return {
            levels:{
                level_2:{
                    //听力等级
                    '2_1': {
                        name: 'LOW',
                        scoreRange: '9-16',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <div class="top-pdf-black">Test takers who receive a Listening section score at the <span class="x-title-bold">Low-Intermediate</span> level typically understand the main idea and some 
                                important details of conversations and lectures that take place in academic settings. These conversations and lectures can include 
                                basic academic language, abstract or complex ideas that are significantly reinforced, complex sentence structures, certain uses of 
                                intonation, and a large amount of information that is repeated or significantly reinforced.</div>
                            </div>
                        `
                    },
                    '2_2': {
                        name: 'LOW',
                        scoreRange: '9-16',
                        content: ` 
                            <div style="word-break: break-word;">
                               <div class="top-pdf-black">Test takers who receive a Listening section score at the <span class="x-title-bold">Low-Intermediate</span> level typically understand the main idea and some 
                                important details of conversations and lectures that take place in academic settings. These conversations and lectures can include 
                                basic academic language, abstract or complex ideas that are significantly reinforced, complex sentence structures, certain uses of 
                                intonation, and a large amount of information that is repeated or significantly reinforced.</div>
                                <div class="xiao-margin-t-15 top-pdf-black">Test takers who score at the Low-Intermediate level typically can</div>
                                <ul style="padding-left: 20px">
                                        <li class="top-pdf-black xiao-margin-l-20">• Understand main ideas, even in complex discussions, when the ideas are repeatedly referred to, extensively elaborated on, or 
                                        illustrated with multiple examples.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Understand explicitly stated important details, but may have difficulty understanding details if they are not reinforced (such 
                                        as through repetition or with an example) or marked as important, or if they are conveyed over several exchanges among different speakers.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Understand some ways that speakers use language to express an opinion or attitude (for example, agreement, disagreement, surprise), 
                                        especially when the opinion or attitude is related to a central theme, clearly marked as important, or supported by intonation.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Understand connections between important ideas, particularly if the ideas are related to a central theme or are repeated, and can 
                                        make appropriate inferences from information expressed in one or two sentences, especially when that information is reinforced.</li>
                                    </ul>
                            </div>
                        `
                    },
                    '3_1': {
                        name: 'HIGH',
                        scoreRange: '17-21',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <div class="top-pdf-black">Test takers who receive a Listening section score at the <span class="x-title-bold">High-Intermediate</span> level typically understand the main ideas 
                                and important details of conversations and lectures that take place in academic settings. The conversations and lectures 
                                may include difficult vocabulary, abstract or complex ideas, complex sentence structures, various uses of intonation, and 
                                information that must be tracked across sequences of</div>
                            </div>
                        `
                    },
                    '3_2': {
                        name: 'HIGH',
                        scoreRange: '17-21',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                 <div class="top-pdf-black">utterances. However, lectures and conversations that are dense with 
                                information may present difficulty if the information is not reinforced.</div>
                                <div class="xiao-margin-t-15 top-pdf-black">Test takers who score at the High-Intermediate level typically can</div>
                                <ul style="padding-left: 20px">
                                        <li class="top-pdf-black xiao-margin-l-20">• Speak clearly and without hesitancy on general or familiar topics, with overall good intelligibility; pauses and hesitations 
                                        (to recall or plan information) are sometimes noticeable when more demanding content is produced, and any 
                                        mispronunciations or intonation errors only occasionally cause problems for the listener.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Produce stretches of speech that demonstrate control of some complex structures and a range of vocabulary, although 
                                        occasional lapses in precision and accuracy may obscure meaning at times.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Convey sufficient information to produce mostly complete summaries, explanations, and opinions, but some ideas
                                        may not be tully developed or may lack elaboration; any lapses in completeness and cohesion may at times affect the otherwise clear progression of ideas.</li>
                                    </ul>
                            </div>
                        `
                    },
                    '4_1': {
                        name: 'ADVANCED',
                        scoreRange: '22–30',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <div class="top-pdf-black">Test takers who receive a Listening section score at the <span class="x-title-bold">Advanced</span> level typically understand conversations and lectures that take 
                                place in academic settings. The conversations and lectures may include difficult vocabulary, abstract or complex ideas, complex 
                                sentence structures, various uses of intonation, and a large amount of information, possibly organized in complex ways.</div>
                            </div>
                        `
                    },
                    '4_2': {
                        name: 'ADVANCED',
                        scoreRange: '22–30',
                        content: ` 
                            <div style="word-break: break-word;"> 
                               <div class="xiao-margin-t-15 top-pdf-black">Test takers who score at the Advanced level typically can</div>
                                <ul style="padding-left: 20px">
                                        <li class="top-pdf-black xiao-margin-l-20">• Speak clearly and use intonation to support meaning so that speech is generally easy to understand and follow; any 
                                        minor lapses do not obscure meaning.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Speak with relative ease on a range of general and academic topics, demonstrating control of an appropriate range of 
                                        grammatical structures and vocabulary; any minor errors may be noticeable, but do not obscure meaning.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Convey mostly well-supported summaries, explanations, and opinions, including both concrete and abstract 
                                        information, with generally well-controlled organization and cohesion; lapses may occur, but they rarely impact overall comprehensibility.</li>
                                  </ul>
                            </div>
                        `
                    },
                },
                level_3:{
                    //口语等级
                    '2_1': {
                        name: 'BASIC',
                        scoreRange: '10–15',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <div class="top-pdf-black">Test takers who receive a Speaking section score at the <span class="x-title-bold">Basic</span> level are typically able to communicate limited information about familiar, everyday topics.</div>
                                <div class="xiao-margin-t-15 top-pdf-black x-title-bold">Test takers who score at the Low-Intermediate level typically can</div>
                            </div>
                        `
                    },
                    '2_2': {
                        name: 'BASIC',
                        scoreRange: '10–15',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <ul style="padding-left: 20px">
                                        <li class="top-pdf-black xiao-margin-l-20">• Speak slowly and carefully so that they make themselves understood, but pronunciation may be strongly influenced by 
                                        the speaker's first language and at times be unintelligible; speech may be marked by frequent pauses, reformulations, and false starts.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Produce mostly short utterances, connecting phrases with simple linking words (such as “and”) to make themselves understood; 
                                        grammar and vocabulary are limited, and frequent pauses may occur while searching for words.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Convey some limited information about familiar topics; supporting points and/or details are generally missing, and main ideas 
                                        may be absent, unclear, or not well connected.</li>
                                    </ul>
                            </div>
                        `
                    },
                    '3_1': {
                        name: 'LOW',
                        scoreRange: '16–19',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <div class="top-pdf-black">Test takers who receive a Speaking section score at the <span class="x-title-bold">Low-Intermediate</span> level are typically able to talk about general or familiar topics with relative ease.</div>
                                <div class="xiao-margin-t-15 top-pdf-black x-title-bold">Test takers who score at the Low-Intermediate level typically can</div>
                            </div>
                        `
                    },
                    '3_2': {
                        name: 'LOW',
                        scoreRange: '16–19',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <ul style="padding-left: 20px">
                                        <li class="top-pdf-black xiao-margin-l-20">• Speak clearly with minor hesitancies about general or familiar topics; longer pauses are noticeable when speaking about 
                                        more complex or academic topics, and mispronunciations may obscure meaning at times.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Produce short stretches of speech consisting of basic grammatical structures connected with “and”, “because” and “so”; 
                                        attempts at longer utterances requiring more complex grammatical structures may be marked by errors and pauses for grammatical planning or repair; use vocabulary 
                                        that is sufficient to discuss general or familiar topics, but limitations in range of vocabulary sometimes result in vague or unclear expression of ideas.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Convey some main points and other relevant information but summaries, explanations, and opinions are sometimes 
                                        incomplete, inaccurate, and/or lack detail; long or complex explanations may lack coherence.</li>
                                    </ul>
                            </div>
                        `
                    },
                    '4_1': {
                        name: 'HIGH',
                        scoreRange: '20–24',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <div class="top-pdf-black">Test takers who receive a Speaking section score at the <span class="x-title-bold">High-Intermediate</span> level are typically able to communicate 
                                effectively on most general or familiar topics, and to make themselves understood when discussing more complex or academic topics.</div>
                                <div class="xiao-margin-t-15 top-pdf-black x-title-bold">Test takers who score at the High-Intermediate level typically can</div>
                            </div>
                        `
                    },
                    '4_2': {
                        name: 'HIGH',
                        scoreRange: '20–24',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <ul style="padding-left: 20px">
                                        <li class="top-pdf-black xiao-margin-l-20">• Speak clearly and without hesitancy on general or familiar topics, with overall good intelligibility; pauses and hesitations
                                        (to recall or plan information) are sometimes noticeable when more demanding content is produced, and any mispronunciations or intonation errors only occasionally cause problems for the listener.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Produce stretches of speech that demonstrate control of some complex structures and a range of vocabulary, although 
                                        occasional lapses in precision and accuracy may obscure meaning at times.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Convey sufficient information to produce mostly complete summaries, explanations, and opinions, but some ideas 
                                        may not be fully developed or may lack elaboration; any lapses in completeness and cohesion may at times affect the otherwise clear progression of ideas.</li>
                                    </ul>
                            </div>
                        `
                    },
                    '5_1': {
                        name: 'ADVANCED',
                        scoreRange: '25–30',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <div class="top-pdf-black">Test takers who receive a Speaking section score at the <span class="x-title-bold">Advanced</span> level are typically able to communicate fluently and effectively on a wide range of topics with little difficulty.</div>
                                <div class="xiao-margin-t-15 top-pdf-black x-title-bold">Test takers who score at the High-Intermediate level typically can</div>
                            </div>
                        `
                    },
                    '5_2': {
                        name: 'ADVANCED',
                        scoreRange: '25–30',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <ul style="padding-left: 20px">
                                        <li class="top-pdf-black xiao-margin-l-20">• Speak clearly and use intonation to support meaning so that speech is generally easy to understand and follow; any minor lapses do not obscure meaning.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Speak with relative ease on a range of general and academic topics, demonstrating control of an appropriate range of grammatical structures and vocabulary; 
                                        any minor errors may be noticeable, but do not obscure meaning.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Convey mostly well-supported summaries, explanations, and opinions, including both concrete and abstract information, with generally well-controlled organization 
                                        and cohesion; lapses may occur, but they rarely impact overall comprehensibility.</li>
                                    </ul>
                            </div>
                        `
                    },
                },
                level_4:{
                    //写作等级
                    '2_1': {
                        name: 'BASIC',
                        scoreRange: '7–12',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <div class="top-pdf-black">Test takers who receive a Writing section score at the <span class="x-title-bold">Basic</span> level are typically able to communicate very basic information in written English.</div>
                                <div class="xiao-margin-t-15 top-pdf-black x-title-bold">Test takers who score at the Low-Intermediate level typically can</div>
                            </div>
                        `
                    },
                    '2_2': {
                        name: 'BASIC',
                        scoreRange: '7–12',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <ul style="padding-left: 20px">
                                        <li class="top-pdf-black xiao-margin-l-20">• Produce some text that is related to the topic, but with little detail and/or lack of organization.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Convey some information from the sources or some ideas on an issue, but grammatical errors, unclear expressions, and or poor sentence structure make their writing difficult to comprehend.may be absent, unclear, or not well connected.</li>
                                    </ul>
                            </div>
                        `
                    },
                    '3_1': {
                        name: 'LOW',
                        scoreRange: '13–16',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <div class="top-pdf-black">Test takers who receive a Writing section score at the <span class="x-title-bold">Low-Intermediate</span> level are typically able to produce simple written texts in English on general or familiar topics.</div>
                                <div class="xiao-margin-t-15 top-pdf-black x-title-bold">Test takers who score at the Low-Intermediate level typically can</div>
                            </div>
                        `
                    },
                    '3_2': {
                        name: 'LOW',
                        scoreRange: '13–16',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <ul style="padding-left: 20px">
                                        <li class="top-pdf-black xiao-margin-l-20">• Produce a simple text that expresses some ideas on an issue, but the development of ideas is limited because of insufficient or inappropriate details and explanations.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Summarize some relevant information from multiple sources, but important ideas from the sources are omitted or significantly misrepresented, especially ideas that require unfamiliar vocabulary or are complex.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Write with limited facility, with language errors obscuring connections or meaning at key junctures between ideas in the text.</li>
                                    </ul>
                            </div>
                        `
                    },
                    '4_1': {
                        name: 'HIGH',
                        scoreRange: '17-23',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <div class="top-pdf-black">Test takers who receive a Writing section score at the <span class="x-title-bold">High-Intermediate</span> level are typically able to write in English well on general 
                                or familiar topics. When writing about complex ideas or ideas on academic topics, they can convey most of the main ideas.</div>
                                <div class="xiao-margin-t-15 top-pdf-black x-title-bold">Test takers who score at the High-Intermediate level typically can</div>
                            </div>
                        `
                    },
                    '4_2': {
                        name: 'HIGH',
                        scoreRange: '17-23',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <ul style="padding-left: 20px">
                                        <li class="top-pdf-black xiao-margin-l-20">• Produce summaries of multiple sources that include most of the main ideas; some important ideas from the sources may
                                        be missing, unclear, or inaccurate.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Express an opinion on an issue clearly; some ideas and explanations may not be fully developed and lapses in cohesion 
                                        may at times affect a clear progression of ideas.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Write with some degree of facility; grammatical mistakes or vague/incorrect uses of words may make the writing difficult to follow in some places.</li>
                                    </ul>
                            </div>
                        `
                    },
                    '5_1': {
                        name: 'ADVANCED',
                        scoreRange: '24–30',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <div class="top-pdf-black">Test takers who receive a Writing section score at the <span class="x-title-bold">Advanced</span> level are typically able to write in English on a wide range of academic and nonacademic topics with confidence and clarity.</div>
                                <div class="xiao-margin-t-15 top-pdf-black x-title-bold">Test takers who score at the Advanced level typically can</div>
                            </div>
                        `
                    },
                    '5_2': {
                        name: 'ADVANCED',
                        scoreRange: '24–30',
                        content: ` 
                            <div style="word-break: break-word;"> 
                                <ul style="padding-left: 20px">
                                        <li class="top-pdf-black xiao-margin-l-20">• Produce clear, well-developed, and well-organized text; ungrammatical, unclear, or unidiomatic use of English is rare.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Express an opinion on a controversial issue, and support that opinion with appropriate details and explanations in writing, demonstrating variety and range of vocabulary and grammatical structures.</li>
                                        <li class="top-pdf-black xiao-margin-l-20">• Select important information from multiple sources, integrate it, and present it coherently and clearly in writing, with only 
                                        occasional minor imprecision in the summary of the source information.</li>
                                    </ul>
                            </div>
                        `
                    },
                }
            }
        }
    },
    template: `<table style="margin-top: 10px;width: 100%;border-spacing: 0;border: 1px solid #3d3d3d;border-collapse: collapse;">
                        <thead>
                            <th style="width: 100px;text-align: center">{{name}}</th>
                            <th style="width: 100px;text-align: center">Level</th>
                            <th style="text-align: left">Your Performance</th>
                        </thead>
                        <tbody>
                            <tr>
                                <td>{{name}}</td>
                                <td style="word-break: break-word">{{ levels['level_' + type] ? levels['level_' + type][level + '_' + num].name : ''}}</td>
                                <td style="text-align: left;padding: 2px;word-break: break-word" v-html="levels['level_' + type] ? levels['level_' + type][level + '_' + num].content : ''"></td>
                            </tr>
                        </tbody>
                    </table>`
};
</script>
