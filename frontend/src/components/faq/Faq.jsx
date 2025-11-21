import { Box, Card, Container, createTheme, Divider, ThemeProvider, Typography } from '@mui/material'
import React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import '../../styles/TableStyles.css';

const theme = createTheme({
    palette: {
        primary: {
            main: '#fa4b4b',
        }
    }
});

const Component1 = () => {
    return (
        <Box>
            <Container maxWidth="lg" >
                <Typography variant='h6' color={'primary'} fontWeight={'normal'}>Origin and philosophy of Rasashastra</Typography>
                <Divider />
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Rasashastra - The science of metal and mineral medicine- is one of the oriental sciences mainly of Hindu origin. It comes in the domain of God Shiva or 'Rudra' an important Deity of Tantric cult. The meaning of word Tantra indicates framework, system or model. It gets a mystical dimension as it is associated with the Shaivite school of thought who emphasizes a systematic practical teaching from creation till salvation of the cosmos, in the form of discussion between Lord Shiva and Goddess Parvati. Along with the manuscripts, historical evidences of metallic artifacts from Harappa and Mohenjodaro indicate the development of the science of metallurgy in 2500 BC. Similarly we find evidences of use of metals, metal-ores and other minerals as medicine in the Ayurvedic Samhitas which date back to1000 B.C. From here the science has trailed through time, contemporarizing itself with the changing situations.
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2} >
                    The golden period of Rasashastra ascertained by historians is from 4th century B.C. till 14th century A.D. In this duration it was blended with the mainstream medicine 'Ayurveda' and emerged as a strong and popular medicine, partly due to the decline of surgical practices owing to Buddhist prevalence in the society.
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Rasashastra is always been understood as a part of alchemy or a secondary branch generated from alchemy which was prevalent in the middle-east area. By medieval times Indian alchemy developed in the tantric domain for anonymity required to perform the complex and somewhat hazardous procedures of metals and minerals; ultimately for the betterment of human life. However, the thin line between alchemy and Rasashastra exists by the clear fact stated by Indian Rasa-Ascetics that alchemy is a step comparable to confirmatory tests in chemistry to ascertain the change that has taken place in the raw and therefore, potentially toxic mineral or metal. The products which comply with this test only should be considered for the use in humans otherwise they must be discarded or processed further till the expected quality parameters are attained. The Indian alchemists while developing the chemical processes of transforming base metals into gold similar to that in Europe & the Middle East, merely considered it as a step towards perfection. Thus before using this medicine they often emphasized the need of bodily perfection through panchakarma therapy prevalent in the main stream medical system 'Ayurveda.'
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2} >
                    This philosophy exactly suits to all other contemporary Yogic, Vedic and Buddhist schools in the Asian continent. Basically all the oriental sciences aim at salvation, maybe due to the deep and thorough understanding of the learned cadre regarding the life process. They guide each knowledge-seeker through practicality to the end swiftly and then considering what he will feel when on top or at the highest achievement they offer a solution for 'peace within self' by inducting oneself towards spirituality. This vision develops after a true long hard work which we find reflecting in ancient Hindu scientific works, rasashastra being no exception to the rule. The only difference is Rasashastra opts for 'Jeevan mukti' i.e. salvation not after death but during the life span as well.
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} >
                    Another point of marvel is when a new idea originates or comes from outer world and germinates in this philosophy it is made aptly suitable for the land and people who are the end-users here. Mercury originates in other parts of continents and Sulfur is less abundant in Indian subcontinent, as research confirms, it's use flourished here in all the directions.
                </Typography>
            </Container>
        </Box>
    )
}

const Component2 = () => {
    return (
        <Box>
            <Container maxWidth="lg" >
                <Typography variant='h6' color={'primary'} fontWeight={'normal'}>Development of Rasashastra As a Medical Branch </Typography>
                <Divider />
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    In the north it is developed as 'Rasashastra' and in the south as 'Siddha Medicine'. 'Rasa' means the elixir of life and the word is attributed to the most important factor responsible for life in various fields of knowledge. In physiology it is the first and foremost Dhatoo (tissue) of such an importance that not a single further process can take place without it.  In the herbal domain it is the essence of a substance. The same meaning is implied to Mercury by denoting it as 'rasa' of the metal mineral kingdom or in other words the metal of utmost importance having distinct properties and unique nature is given the term 'Rasa'. Etymology "Aharaha sarati iti rasah" of the word 'Rasa' explains its physical state to be liquid. Hence the science which develops with the central theme of 'rasa-mercury' is Rasashastra. Rasaushadhi are widely used in Northern and Central India
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} >
                    The term Siddha originally denotes one of the eighteen categories of celestial beings. The term is derived from the Sanskrit root sidh meaning "accomplishment" or "achievement". The historical documents give an account of 84 Siddhas of Vajrayana Buddhism, the Natha Siddhas of North India, or the medieval alchemists known as the Rasa Siddhas. The tradition of Siddha medicine is restricted to the geographical area called Tamilnadu and part of Keral state in Southern part of India.
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'bold'}>Source materials :</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} >
                    Rasashastra predominantly deals with 'metal and minerals' out of the three categories of drugs used in Ayurveda. Medicinal plants and animal products are mainly used as processing agents for the metals. The drugs are classified into ten main categories depending on their importance graded on the scale of reaction with mercury. The groups and names of some drugs are as follows.
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'}>
                    <ul>
                        <li>Maharasa - Mica, Tourmaline, Chalcopyrite, Iron pyrite, Shilajit, Copper sulphate, Bismuth, Zinc oxide.</li>
                        <li>Uparasa - Sulfur, Iron oxide, Ferrous sulfate, Potash alum, Arsenic trisulphide, Arsenic disulphide, Corrylium, Kankushtha.</li>
                        <li>Sadharan Rasa - Kampillaka, Arsenic oxide, Cowrie, Ammonium chloride, Ambergris, Red oxide of mercury, Mercury sulphide, Lead oxide</li>
                        <li>Dhatoovarga - Gold, Silver, Copper, Iron, Lead, Tin, Zinc, Brass, Bronze, white metal.</li>
                        <li>Ratnavarga - Ruby, Pearl, Coral, Emerald, Topaz, Diamond, Sapphire, Cinnamon, Cat's eye.</li>
                        <li>Uparatnavarga - Tourmaline, Sun stone, Moon stone, Lapis lazuli, Turquoise, Quartz, Jade, Amber, Rock crystal, Serpentine.</li>
                        <li>Sudhavarga - Pearl, Coral, Oyster shell/ mother of pearl, Conch shell, Cowrie, Cuttlefish bone, Lime stone, Calcium phosphate, Lime silicate, Dear Horn, Bones of Sheep, Chalk.etc</li>
                        <li>Ksharavarga - Borax, Barley alkali, Sajjikshar</li>
                        <li>Lavanvarga - Common salt, Rock salt, artificial salt prepared from, plant, Salt from lake etc.</li>
                        <li>Vishopvishavarg - There are 18 types of poisons out of which 8 should be used in medicines viz. Vatsanabha (Aconitum ferox), Mustaka, saktuka etc.</li>
                    </ul>
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} >
                    The last group is mentioned in the original rasashastra texts only to the required extent and it is elaborated partly in Nighantoo grantha or Vishtantra. Statistics gives the number of individual drugs as 84 including Rasa-Mercury and excluding Vishadravya.
                </Typography>
            </Container>
        </Box>
    )
}

const Component3 = () => {
    return (
        <Box>
            <Container maxWidth="lg" >
                <Typography variant='h6' color={'primary'} fontWeight={'normal'}>Importance of Mercury</Typography>
                <Divider />
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Mercury the foremost drug of Rasashastra which preserves its mystical links with Tantra and Alchemy, is considered as a living substance or a living being. In the process of converting it into a rejuvinating medicine it goes through all of the same processes as the sadhaka who seeks salvation.  First the mercury is `awakened', made `hungry', it is `fed', made to `swoon', and lastly `killed'. Here the word `Killing' refers to incineration in the symbolism of the Sandhya Bhashya. The similarity in Indian and other thought schools such as Milesian, during more or less same time frame, where no distinction is seen between animate and inanimate world or spirit and matter is worth knowing. But at the same time another thought school 'Sankhya' hypothesizes the prakriti- purush theorem which forms the basis of Ayurvedic principles. Though such differences are observed in the theoretical framework, at practical level rasaushadhi work on the principles of Ayurveda. A new term is introduced at this juncture 'Rasa Vaidya'.
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} >
                    Mercury traditionally has many different names each indicative of its single use leading to a multidimensional substance. Rasa-vaidya have tried to classify the functions into two aspects; treatment of diseases and rejuvenation (Rasayan) of the body to achieve "Jeevanmukti" and they have succeeded to some extent in separating the 'Dehavad' aspect from alchemical 'Dhatuvada' (transmutation of lower metals into noble metal) though it is not easy. Rasavaidya direct that instead of all the eighteen stepwise reactions called as Ashtadashasamskara performed on mercury only the first eight steps, Ashtasamskara are sufficient for the treatment of diseases.
                </Typography>
            </Container>
        </Box>
    )
}

const Component4 = () => {
    return (
        <Box>
            <Container maxWidth="lg" >
                <Typography variant='h6' color={'primary'} fontWeight={'normal'}>Importance of Mercury</Typography>
                <Divider />
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'bold'} mb={2}>
                    <ul>
                        <li>Identification of Sample</li>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                            Selection of proper Raw material: From the available material and its prototypes one has to select a specific sample depending on the selection criteria and some tests described; to be more precise taught to the disciple in the living tradition of Rasavaidya. Once the right material is selected it is processed according to the nature of the material and desired end product. Basic four methods are elaborated which can be used signally or in combination as per the need.
                        </Typography>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                            <ul>
                                <li>Shodhan- Detoxification from physiological viewpoint</li>
                                <li>Bhasmikaran - incineration</li>
                                <li>Satvapatan- extraction</li>
                                <li>Druti nirman- change of state from solid to liquid</li>
                            </ul>
                        </Typography>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                            Generally 'Shodhana' is employed to all the drugs and then the drug is exposed to any one of the remaining process depending on the requirement. Complex procedures such as Satvabhasma or Nag - Vanga jarana are also described.
                        </Typography>

                        <li>Measuring system</li>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                            For the preparations of various medicines 'Rasashastra Mana' was used. The unit value of the measure is a little less than the measure system adapted for general and herbal use, but the measuring instruments were the same. e.g.
                        </Typography>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                            <ul>
                                <li>1 karsha = 72 ratti =720mg. in Rasashastra; whereas</li>
                                <li>1 karsha = 96 ratti =960mg. in Kalinga or Magadha system</li>
                            </ul>
                        </Typography>

                        <li>Equipments</li>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                            Various equipments mainly of local made and biodegradable type were used to process the metals and minerals. These are classified into four groups viz.
                        </Typography>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'medium'} mb={2}>
                            <ol>
                                <li>Yantra</li>
                                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                                    Acharya Somadeva defines Yantra as an assembly used by Rasavaidya to process mercury or to carry out different pharmaceutical experiments of mercury such as boiling, sublimating, etc. In all 106 types of yantras can be identified where in minor modifications are counted separately.
                                </Typography>
                                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                                    Typically a yantra is made up of earthen vessel or pots of various shapes and sizes, glass bottles, iron pots or pans, mortars, bamboo pipes, etc. these are similar to now a days apparatus. The method of selection of apparatus and assembly depends on the process for which any particular yantra is to be used.
                                </Typography>

                                <li>Puta </li>
                                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                                    In the Rasashastra context the word indicates the process of repeated heating to convert metals and minerals into bio-assimilable substance known as 'Bhasma'
                                </Typography>
                                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                                    In continuation with the etymological meaning 'puta' is defined as the measure of amount of heat required to convert or transform any metal or mineral. The amount is substance specific and measured in terms of number or weight of fuel. The classification of Puta available in archives is according to size and heat type such as direct or indirect, used.
                                </Typography>
                                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                                    Puta is carried out inside the ground in a well constructed pit. Generally the pit is build with bricks. Measure fuel is cowdung in the form of round big pieces, small fragments or powder. Fuels such as husk, hot sand, charcoal are also used depending on the substance and process.
                                </Typography>

                                <li>Musha</li>
                                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                                    It is the particular apparatus which takes away unwanted or impure part of the material or element .It is comparable with modern crucible.
                                </Typography>
                                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                                    Mushas are classified into three types based on three criteria viz. raw material, color or function and shape. Various materials in variety of combinations are used to prepare particular type of musha. White  thick granular sticky clay, black cotton soil, lake mud, burnt ant hill soil, soil of earthworms, agnimrittika, toyamrittika, soil used by potter, red clay, burnt charcoal, kitta i.e. natural iron oxide, burnt husk, haematite powder, chalk, salt, hard sand, burnt cow dung cakes, excreta of goat or horse or elephant, milk of buffalo or goat, powdered molasses, decoction of Acacia arabica , white stone powder, human hair, jute fibers, zinc ore powder, drugs of Bidavarga,Raktavarga, Shukla varga and Ksharvarga etc. It is evident that mushas are a part of an assembly, are used to melt metals, to extract essence of some ores, to prepare amalgams, to convert precious stones into liquid form [druti] and occasionally to prepare bhasma of some metals.
                                </Typography>

                                <li>Koshthi</li>
                                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                                    Koshthi is the chamber used to extract 'essence' [Satva] of metals or to further purify the satva.  These are modifications of routinely used house burners 'Chulhas' to suit the specialized procedures. It is comparable with modern furnace. The critical study reveals that a specific type of clay is prepared to build a particular type of Koshthi. Some other materials are also described as they form a crucial part of Koshthi. Sometimes equipment like khalvayantra or valukayantra becomes an important apparatus in the Koshthi. Fuels like Charcoal of Vansha, Khadira, Madhuka, Badari, Daru, are used in the Koshthi. Building a Koshthi is a skillful task. The dimensions and shapes of each are described in detail. It is constructed in the soil or some times above the ground level depending on the requirement. The processes that take place in a Koshthi are to extract the soft as well as hard substances like mica, gold, hartal ,to separate  the ingredients from a mixed metal, to prepare Kupipakva rasayanas, to melt copper, to incinerate hartala, somala,
                                </Typography>
                                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                                    to prepare alkalis and moreover to carry out Svedana of Parada Pishti etc.
                                </Typography>
                            </ol>
                        </Typography>

                        <li>Formulations</li>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                            The basic finished products further were developed into higher and complex dosage forms such as Khalvi Rasa (Pills), Parpati Rasa, Pottali Rasa, and Kupipakwa rasa targeted towards specific organs systems like GI Tract, Nervous system etc. These are comparable to novel drug delivery systems.
                        </Typography>

                        <li>Quality parameters</li>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                            In all the processes general and substance specific rules and guidelines are led down so as to maintain the quality of the product right from selection, in process up to finished product levels. Some physicochemical tests are described to ascertain the quality of finished product. Procedures like Amritikaran are described as a safety measure for possible chance of adverse effect. Concepts of good colour and appealing nature of the medicine is evident from 'Lohitikaran process.
                        </Typography>
                    </ul>
                </Typography>
                <Typography color={'GrayText'} fontWeight={'bold'}>Regulatory system</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Similar system of  Physician to King (Rajvaidya), free sample to the needy patient (Dhanvantaribhaga), sample medicine from pharmacy for poor patients (Rudrabhaga) in  specific proportions that existed for plant medicine in the traditional dynasty method was applicable to Rasashastra.
                </Typography>
            </Container>
        </Box>
    )
}

const Component5 = () => {
    return (
        <Box>
            <Container maxWidth="lg" >
                <Typography variant='h6' color={'primary'} fontWeight={'normal'}>Administration of Medicine</Typography>
                <Divider />
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    The most important characteristic of rasa-drugs is their small dose of 120-240mgs as compared to that of herbal medicine 3-4gms. It varies according to the drug and type of finished product whether it is shuddha, bhasma, satva or druti.  Description of 'Suchikabharan Rasa' is indicative the first try of parenteral administration of drug through the scalp vein. It is said that specific dietary restrictions are not necessary while administering these medicines but treatises like Rasaratnasamucchaya, Bhaishajyaratnavali do advice dietetic specifications.  These concepts are indicative of not only drug interaction but point towards drug food interaction as well.
                </Typography>
            </Container>
        </Box>
    )
}

const Component6 = () => {
    return (
        <Box>
            <Container maxWidth="lg" >
                <Typography variant='h6' color={'primary'} fontWeight={'normal'}>Literature of Rasashastra</Typography>
                <Divider />
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    The literature is available in various forms manuscripts, edited prints, archives, text books, corporate and private documents, experiential data form. If you read Rasashastra along with the mythological literature social undercurrents that always influence science of any time make it easy for you to select the scientific theme from the jargon of elaborate yet ambiguous information. The important positive part is that the science has withstood onslaught of historical sifts in dynasties, religions, cultures and has continued till date. But at the same time it poses us to various puzzles particularly of meanings of words their peculiar meaning in those times. The oral tradition in ancient India invariably stands true for rasashastra and moreover it is with actual practical training. The blot of secrecy came to the science to preserve its dual potential from the bad element of the society. This was a preventive step adopted by the wise and knowledgeable people in the field. Since fifteen century onwards blending of rasa drugs into herbal drugs is so strong that the separation of these two branches exists only at the initial philosophical levels. Rasashastra became a part and parcel of Ayurveda as it was the only system dealing with the understanding of human body. Rasaushadhi gained popularity owing to their low dose, predictable quick results, carrying suitability, palatability as compared to that of herbal medicines; which continues till date amongst practicing vaidya.
                </Typography>
            </Container>
        </Box>
    )
}

const Component7 = () => {
    return (
        <Box>
            <Container maxWidth="lg" >
                <Typography variant='h6' color={'primary'} fontWeight={'normal'}>Current Scenario of Rasashastra Medicine</Typography>
                <Divider />
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'bold'} mb={2}>
                    <ul>
                        <li>Current situation</li>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                            Today there are some living traditions those are dealing in Rasaushadhi. The typical 'teacher disciple' system is on the verge of extinction. Pharmaceutical companies small and big are the manufacturing these medicines. Generally they are following the traditional rules. Recent technological advances offer a better quality management and big firms make sure its usage; however smaller ones do not think it is necessary. At the government level Guidelines do exist but as usual the problem of implementation remains true here also.
                        </Typography>
                        <li>Advantages and Disadvantages</li>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                            Manufacturing of the Bhasmas are Region specific in terms of raw drug, processing drugs, equipments and therapeutic uses making it cost effective and therefore affordable by the local population. Majority such good and potential medicines can not be made available to a wider population unless someone has an approach. On the other hand all the above said things are subjective and one has to rely on the manufacturing person's words for quality standards and use, which vary considerably from person to person and region to region as surveys show.
                        </Typography>
                        <li>Future</li>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                            The study of Rasashastra reveals some major facts
                        </Typography>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                            <ul>
                                <li>Identifying Metals and Minerals as medicines</li>
                                <li>Understanding of their toxic nature</li>
                                <li>Process development to nullify toxicity</li>
                                <li>Single and complex formulation Development</li>
                                <li>Usage in clinical practice</li>
                                <li>Documentation of toxic signs on humans and its management</li>
                            </ul>
                        </Typography>
                    </ul>
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    If Ayurvedic fraternity preserves the tradition particularly evident in Rasashastra, of being contemporary using new technological advances such as nano molecules to further develop and refine drug delivery systems the future is bright. At the same time Quality assurance system needs to be strengthened and rigorous, considering the hazardous potential of the raw materials.
                </Typography>
            </Container>
        </Box>
    )
}

const Component8 = () => {
    return (
        <Box>
            <Container maxWidth="lg">
                <Typography variant='h6' color={'primary'} fontWeight={'normal'}>Parada - Mercury</Typography>
                <Divider />
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Parad, Rasa or mercury is the foremost and important drug in rasashastra or the traditional system of metal - mineral drugs. Chapters on mercury are written in a bit different style than the other drugs. Here; maintaining the focus on the medicinal side of mercury, information is compiled in the standard format designed for this database.
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    The general outline regarding other aspects which come across rasashastra texts and are often criticized condescendingly by the scientific community are described in this note, in short with a view to give an interested reader a glimpse of what is available.
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}><b>Mercury as a rejuvenator :</b></Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    It is a well-known fact that routes of origin and development of Rasashastra are linked to Yogik and Tantrik philosophies rather than Ayurveda. Concepts of Spirituality, aspirations for Self-realization, theory of Re-incarnation are deeply embedded in oriental philosophical works as said above. 'Yoga' enlightens the path of self-realization through the eight steps starting from Yama, Niyama, etc; while Tantrik tradition takes the path through materials and is interested more in inventing the means to achieve healthy longevity. These two sciences go hand in hand because unless the sensitivity of all sense organs and intelligence power are developed up to a maximal level through yoga practices there can neither be self-realization nor the perseverance to carry out the complex and tedious procedures of Tantra. From the Tantrik and Yogik philosophy it is evident that life is a process between birth and death which is dependent on 'Pranavayu'. They want, not only to extend the lifespan but to avoid old age which may pose diseases and dependability. Unlike the thought of betterment after death these schools focused their attention on longevity- being healthy, by inculcating some physical practices, diet, meditation, and medicines. Through their experimentation and insights after extensive experience; in the yoga domain; they developed a sequential methodology of eight steps of yoga and in medicine they identified 'Mercury' as the best rejuvenator.
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}><b>Rituals for Mercury processing :</b></Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    The Tantra has been developed during such a period of human development where personification of objects was considered very natural or distinction between the living and the non-living was yet to appear in clear manner. The examples like mountains having wings, description of the sea as a powerful king or each one of the Panchmahabhootas described as a human being -beautiful, wearing jewelry, silk cloths and also showing all human emotional traits- are the evidences of the thinking line. This trait is clearly evident in rasashastra very boldly about only one drug - Mercury. Mercury is considered as the son of God Shiva and Goddess Parvati or is the semen of Shiva (indicative of its proliferating nature.) having divine powers and therefore rituals such as worshipping it with flowers, bathing it using Panchamrita are described. On the other hand, human nature is superimposed on mercury and descriptions about "it is made hungry, given food to eat, sometimes it vomits, at other times it digests food satisfactorily, it is unstable in character, flirt in nature-who runs after a beautiful girl and falls into the pits on the road " are found in the texts. In nutshell the description is written considering 'mercury as human' who has birth and death. When it dies 'Mrita' as per the accurately designed method it exhibits expected benefits; otherwise it is harmful to the body. For rest of the drugs there are myths associated depicting their origin or potentials but that is all. The fact leads to one scientific understanding that Mercury was the substance of prime importance.
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}><b>Variety of Mercurial products as a medicine:</b></Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Initially the ancient metallurgy 'tantra' was used at the times of need but then it blended into the prevalent Ayurveda which was predominantly using medicinal herbs for the treatment of diseases. The union of these two culminated in the development of newer dosage forms like Parpati, Pottali, Sindoor which are comparable to novel drug delivery systems.
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Mercury is a potentially toxic substance. There are two thought schools about understanding of the toxicities. One has identified eight types (ashtamahadosh) while the other has identified twelve (dvadashdosha). Both the schools unanimously underline that mercury is beneficial only when it is completely devoid of the toxicity. Both have designed procedures to detoxify mercury.
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    One follows the 'Ashtadasha Sanskar-sequential eighteen procedures' and the second propounds samanya shodhan - vishesh shodhan i. e. generalized and specialized methods aiming at ashtadosha concept. Text like Rasaratnasamucchaya advises ashtsanskar from a medicinal viewpoint while the later texts like Ayurvedapraksh notes vishesh shodhan and sanskar both. The type and amount of mercury one should select along with the necessary equipment are described in detail in the drug information format.
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    An overall short interpretation about the procedures is described below.
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'bold'} mb={2}>
                    <ul>
                        <li><b>Jarana</b></li>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                            A type of reaction where mercury is processed predominantly with Sulfur, Mica, Gold, or Diamond and the end product is used as either medicine or an intermediate step for further procedure.
                        </Typography>
                        <li><b>Ashtasanskar</b></li>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                            A stepwise sequential procedure forming the base for moorcchna and thereafter used as medicine.
                        </Typography>
                        <li><b>Shuddhi</b></li>
                        <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                            Various procedures performed on mercury to reduce its capability to generate the specific groups of toxic effects. These are with respect to the 'eight types of dosha' raw mercury possesses. There is a process called general Shodhan which is performed instead of all the eight and mercury extracted from Cinnabar termed as 'Hingulothha Parad' is also considered Shuddha.
                        </Typography>
                        <li>
                            <b>The mercurial end products are divided into three categories and for these, any one of the above described processed state is suitable:</b>
                            <ul>
                                <li><b>Bandha</b></li>
                                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                                    25 types of reactions are described, which have various effects. The end product is known as <u>Baddha Parad</u>.
                                </Typography>
                                <li><b>Moorchana</b></li>
                                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                                    A type of reaction where mercury is in consumable form but not bhasma. The end product is known as <u>Moorcchita Parad</u>.
                                </Typography>
                                <li><b>Bhasma</b></li>
                                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                                    A process which converts mercury into the administrable form. This is known as '<u>Parad Bhasma</u>'.
                                </Typography>
                            </ul>
                        </li>
                    </ul>
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}><b>Mercury as a rejuvenator :</b></Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Apart from the medicinal use, mercury is considered as the best rejuvenator. The product after the eighteen sequential procedures is subjected to bhasmikaran which yields different varieties of bhasma. Any one of these is administered with anupan of Abhraka, Kantaloha, honey in a human being who has undergone the Panchkarma therapy of Ayurveda; then it acts as a rejuvenator. Also, some more combinations are described in the texts from the Dehavada domain.
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    For better understanding, interested readers should read from the original texts listed in the bibliography.
                </Typography>
            </Container>
        </Box>
    )
}

const Component9 = () => {
    return (
        <Box>
            <Container maxWidth="lg">
                <Typography variant='h6' color={'primary'} fontWeight={'normal'}>RASASHALA : A PHARMACY</Typography>
                <Divider />
                <Typography align='justify' variant='body1' color={'GrayText'}>
                    Medicines from metals and minerals are prepared in the pharmacy.
                </Typography>
                <Typography align='justify' variant='body1' color={'GrayText'}>
                    The place selected to build the pharmacy should be on the outskirts of the city situated on the naturally landscaped area; in the north, north east or east direction. It should have ample water supply and easy availability of all the types of drugs. The area should be spacious with a high protective wall on all its sides.
                </Typography>
                <Typography align='justify' variant='body1' fontWeight='bold' color={'GrayText'}>Internal structure of Rasashala -</Typography>
                <Typography align='justify' variant='body1' color={'GrayText'}>
                    The pharmacy building must be an attractive yet useful structure amidst an aesthetically designed garden; with huge halls and work sections. The sections are constructed according to the standard methods and requirements. These are well ventilated, decorated with flowers, paintings etc.
                </Typography>
                <Typography align='justify' variant='body1' fontWeight='bold' color={'GrayText'}>The sections of the pharmacy are as follows:</Typography>
                <ul>
                    <li><Typography color={'GrayText'}><b>East side</b>: A small temple of the deity 'Rasabhairava - Shivalinga made up of Mercury.</Typography></li>
                    <li><Typography color={'GrayText'}><b>South-east</b>: Kilns, furnaces for heating, boiling processes (Agnikarma).</Typography></li>
                    <li><Typography color={'GrayText'}><b>South</b>: Grinding, powdering, triturating processes (Pashankarma).</Typography></li>
                    <li><Typography color={'GrayText'}><b>South-west</b>: Cutting processes (Shastrakarma).</Typography></li>
                    <li><Typography color={'GrayText'}><b>West</b>: Water arrangement and washing procedures (Kshalankarma).</Typography></li>
                    <li><Typography color={'GrayText'}><b>North-west</b>: Drying (Shoshankarma).</Typography></li>
                    <li><Typography color={'GrayText'}><b>North</b>: Mercurial procedures related to transmutation and Rasayana (Vedhakarma).</Typography></li>
                    <li><Typography color={'GrayText'}><b>North-east</b>: Storage of raw material and finished products as well (Padarthsangraha and Siddhavastustapana).</Typography></li>
                </ul>
                <Typography align='justify' variant='body1' color={'GrayText'}>
                    In the above description nothing is elaborated on the paper work, staff sitting arrangements etc. One can take it for granted that on the eastern side near the temple there can be sufficient space available for the rooms for the managerial and clerical purposes. Vd. Siddhinandan Mishraji has suggested in his book that the office area should be in the Southern side near the grinding section.
                </Typography>
                <Typography align='justify' variant='body1' fontWeight='bold' color={'GrayText'}>Equipments in the Rasashala -</Typography>
                <Typography align='justify' variant='body1' color={'GrayText'}>
                    The pharmacy must be well equipped with all the necessary articles.
                </Typography>
                <ul>
                    <li><Typography color={'GrayText'}><b>Various furnaces</b>: Satvapatan Koshti (metal extraction), Sura Koshthi (Distillation of alcohol), Patal Koshthi (oil extraction) and other small and big burners.</Typography></li>
                    <li><Typography color={'GrayText'}><b>Water Containers</b>: Large shape and many in numbers.</Typography></li>
                    <li><Typography color={'GrayText'}><b>Bellows and Tubes</b>: Two types of bellows; tubes of bamboo and metals.</Typography></li>
                    <li><Typography color={'GrayText'}><b>Containers</b>: Made up of Gold, Silver, Bronz, Copper, stone etc. and of various sizes shapes and with or without lids. Leather bags for storage.</Typography></li>
                    <li><Typography color={'GrayText'}><b>Other instruments</b>: Variety of small instruments like spade, pairs of tongs and scissors, spoons, spatula etc.</Typography></li>
                    <li><Typography color={'GrayText'}><b>Mortar-pastels</b>: All types of mortars like round, half round shaped made up of stone and Kantloha along with suitable pastels. Hammer mills, stone mills, big stone grinders etc.</Typography></li>
                    <li><Typography color={'GrayText'}><b>Sieves and Sifters</b>: Variety of sieves and peculiar type of cloth for sieving and filtration.</Typography></li>
                    <li><Typography color={'GrayText'}><b>Rods</b>: Small and big iron rods, tripods and stands.</Typography></li>
                    <li><Typography color={'GrayText'}><b>Crucibles</b>: All types of crucibles (moosha).</Typography></li>
                    <li><Typography color={'GrayText'}><b>Heating materials</b>: Fuels like coals of all types, cowdung cakes and powder, sand, husk and materials used for sealing such as white clay, yellow clay, cotton etc.</Typography></li>
                    <li><Typography color={'GrayText'}><b>Miscellaneous</b>: Bottles and pots of various materials like glass, clay, shells, bamboo. Sharav and other small utensils for various purposes. Cutters of different sizes, kurchika - a special type of instrument. All the materials essential for washing and cleaning of Rasashala should be stored.</Typography></li>
                </ul>
                <Typography align='justify' variant='body1' color={'GrayText'}>
                    This is a nominal list. Apart from these all many materials, small instruments are made to order according to the requirement.
                </Typography>
                <Typography align='justify' variant='body1' fontWeight='bold' color={'GrayText'}>Raw Materials in the Rasashala -</Typography>
                <Typography align='justify' variant='body1' color={'GrayText'}>
                    Raw materials of various sources should be collected at proper times and stored properly according to the requirements of each material.
                </Typography>
                <ol>
                    <li><Typography color={'GrayText'}><b>Plant origin</b> - e.g. emblica, occimum, Azadirecta etc.</Typography></li>
                    <li><Typography color={'GrayText'}><b>Mineral Origin</b> - gold, sulfur etc.</Typography></li>
                    <li><Typography color={'GrayText'}><b>Animal origin</b> - milk, gorochana, musk etc.</Typography></li>
                </ol>
                <Typography align='justify' variant='body1' fontWeight='bold' color={'GrayText'}>Staff in the Rasashala -</Typography>
                <Typography align='justify' variant='body1' color={'GrayText'}>
                    The entrepreneur of rasashala should be technically sound about pharmacognosy- instruments- procedure- dosage forms, learnt from a knowledgeable teacher, hard worker, financially stable, having legal backing, socially esteemed and also committed towards society. He gains success and siddhi. Such an entrepreneur should appoint experts to run the pharmacy. The general expectations like; a person should be honest, work to the fullest extent, believer in God, truthful, having hygienic habits are jotted down in many shlokas along with some guidelines from palmistry and astrology.
                </Typography>
                <Typography align='justify' variant='body1' color={'GrayText'}>
                    The staffing pattern is specific according to the job requirements. The approach is multidisciplinary and need-based.
                </Typography>
                <ul>
                    <li><Typography color={'GrayText'}><b>Rasavaidya</b>: The person well experienced in paradkriya (mercurial procedures) and also is a creative thinker. There can be more than one persons. (Pharmaceutics- Production in charge)</Typography></li>
                    <li><Typography color={'GrayText'}><b>Nighantudnya</b>: The scientist, well versed in the identification of drugs from all the sources (Pharmacognosist).</Typography></li>
                    <li><Typography color={'GrayText'}><b>Vartika</b>: The expert who knows prevalent practices in the society and also aware of the basic principles of all sciences. (? Marketeer)</Typography></li>
                    <li><Typography color={'GrayText'}><b>Sarvadeshjbhashadnya</b>: The expert of different languages (Linguist).</Typography></li>
                    <li><Typography color={'GrayText'}><b>Paricharaka</b>: The person should be physically mentally strong, hardworking, having clean habits. (Labourer)</Typography></li>
                    <li><Typography color={'GrayText'}><b>Nidhisadhaka</b>: The person experienced in techniques and chanting the mantras to keep away contamination of stored drugs. (Storekeeper).</Typography></li>
                    <li><Typography color={'GrayText'}><b>Rasayanvida</b>: The person who is honest, not greedy, religious, disciplinarian, careful about his food habits should work as a 'Rasayana expert'. (Rejuvenator)</Typography></li>
                    <li><Typography color={'GrayText'}><b>Dhatuvida</b>: The person who is wealthy, generous, well equipped with instruments, follows the instructions of the teacher or entrepreneur correctly should be in charge of the section. (Metallurgist)</Typography></li>
                    <li><Typography color={'GrayText'}><b>Balisadhaka</b>: The one taking care of superstitious aspects prevalent in those times.</Typography></li>
                </ul>
                <Typography align='justify' variant='body1' color={'GrayText'}>
                    It can be concluded from the above description that Rasashastra was a well-established, legal, noble profession within the social limits.
                </Typography>
            </Container>
        </Box>
    );
};

const Component10 = () => {
    return (
        <Box>
            <Container maxWidth="lg">
                <Typography variant='h6' color={'primary'} fontWeight={'normal'}>Classification of Rasadrugs</Typography>
                <Divider />
                <Typography align='justify' variant='body1' mb={2} color={'GrayText'}>
                    The history of use of metals, ores, natural clays and minerals dates back to various civilizations. Harappa and Mohenjodaro excavations give an idea about development of metal science during 2500BC. It actually was a long development begun some 10 000 years ago as the history suggests. Metals initially were used to fulfill the routine needs of livelihood. Historical evidences elaborate about metal-pots, jewelry, utensils, construction materials, artifacts and about metal workers too. Iron pillars, temple of Konark depict the fact that Metallurgy was at its Zenith some time during the middle age in the Indian subcontinent. This is true for the rest of the world. Not only the extraction of metals from respective ores was known but their peculiar property of forming various alloys in different combinations and percentages was also known.
                </Typography>
                <Typography align='justify' variant='body1' mb={2} color={'GrayText'}>
                    It is difficult to understand the basis of classification of all the natural elements those people followed. With reference to Rasashastra two schools are clearly understood. Here the most important drug is mercury and classification of rest of the drugs is based on it. The first school uses Rasa and Uparasa system where mercury is 'Rasa' and remaining all the drugs are 'Uparasas.' This system is followed in the texts like Anandkanda and Ayurvedaprakash. The second school  has developed a system where Mercury 'Rasa' is in the center and rest of the drugs are grouped in multiple levels as Maharas, Uparasa, Sadharan rasa, Lauha (metals), Ratna (precious stones)Uparatna (semiprecious stones), Sudha, Kshar,  Lavan and Visha-upvisha. This system is followed in texts like Rasarnava, Rasaprakashsudhakar, Rasaratnasamucchaya and almost all the later texts with some exceptions.
                </Typography>
                <Typography align='justify' variant='body1' color={'GrayText'}>
                    The possible reasons for second type of the classification are pointing towards the complexity involved some factors can be listed as below:
                </Typography>
                <ul>
                    <li>
                        <Typography align='justify' variant='body1' color={'GrayText'}>
                            Importance of the drugs to react with Mercury mostly in its sequential procedure, 'Samskara' aimed at Dehavad and to be more specific Lohavad.
                        </Typography>
                    </li>
                    <li>
                        <Typography align='justify' variant='body1' color={'GrayText'}>
                            Variety of end products produced from the drug. For example end products prepared from the drugs in the group Maharas are of different categories like Bhasma, Sattva, Druti which is applicable to metal and gemstone groups also. On the other hand,the end products from Uprasa and the remaining groups are mostly 'shuddha' forms.
                        </Typography>
                    </li>
                    <li>
                        <Typography align='justify' variant='body1' color={'GrayText'}>
                            The paraphernalia of pharmacological efficacy is wider for the drugs in Maharasa and such groups as compared to the rest.
                        </Typography>
                    </li>
                </ul>
                <Typography align='justify' variant='body1' mb={2} color={'GrayText'}>
                    The standard Classification method which is adopted by Rasaratnasamucchaya and all the later texts including archives is presented here in tabular form. The names are chemical names.
                </Typography>
                <table border="1" cellpadding="2" cellspacing="0" width="90%" bordercolor="#000000">
                    <tr>
                        <td width="4%" valign="top" align="left">&nbsp;</td>
                        <td width="26%" valign="top" align="center"><b>CATEGORY</b></td>
                        <td width="70%" valign="top" align="center"><b>METALS AND MINERALS</b></td>
                    </tr>
                    <tr>
                        <td width="4%" valign="top" align="left">I</td>
                        <td width="26%" valign="top" align="left">Maharasa</td>
                        <td width="70%" valign="top" align="left">Mica, Tourmaline, Chalcopyrite, Iron pyrite, Shilajit, Copper sulphate, Bismuth, Zinc oxide.</td>
                    </tr>
                    <tr>
                        <td width="4%" valign="top" align="left">II</td>
                        <td width="26%" valign="top" align="left">Uparasa</td>
                        <td width="70%" valign="top" align="left">Sulfur, Iron oxide, Ferrous sulfate, Potash alum, Arsenic trisulphide, Arsenic disulphide, Corrylium, Kankushtha.</td>
                    </tr>
                    <tr>
                        <td width="4%" valign="top" align="left">III</td>
                        <td width="26%" valign="top" align="left">Sadharan Rasa</td>
                        <td width="70%" valign="top" align="left">Kampillaka, Arsenic oxide, Ammonium chloride, Cowrie, Ambergris, Red oxide of mercury, Mercury sulphide, Lead oxide</td>
                    </tr>
                    <tr>
                        <td width="4%" valign="top" align="left">IV</td>
                        <td width="26%" valign="top" align="left">Lauhavarga</td>
                        <td width="70%" valign="top" align="left">Gold, Silver, Copper, Iron, Lead, Tin, Zinc, Brass, Bronze, white metal.</td>
                    </tr>
                    <tr>
                        <td width="4%" valign="top" align="left">V</td>
                        <td width="26%" valign="top" align="left">Ratnavarga</td>
                        <td width="70%" valign="top" align="left">Ruby, Pearl, Coral, Emerald, Topaz, Diamond, Sapphire, Cinnamon, Cat's eye.</td>
                    </tr>
                    <tr>
                        <td width="4%" valign="top" align="left">VI</td>
                        <td width="26%" valign="top" align="left">Upratnavarga</td>
                        <td width="70%" valign="top" align="left">Tourmaline, Sun stone, Moon stone, Lapis lazuli, Turquoise, Quartz, Jade, Amber, Rock crystal, Serpentine</td>
                    </tr>
                    <tr>
                        <td width="4%" valign="top" align="left">VII</td>
                        <td width="26%" valign="top" align="left">Sudhavarga</td>
                        <td width="70%" valign="top" align="left">Pearl, Coral, Oyster shell/ mother of pearl, Conch shell, Cowrie, Cuttlefish bone, Lime stone, Calcium phosphate, Lime silicate, Dear Horn, Bones of Sheep, Chalk.etc</td>
                    </tr>
                    <tr>
                        <td width="4%" valign="top" align="left">VIII</td>
                        <td width="26%" valign="top" align="left">Ksharavarga</td>
                        <td width="70%" valign="top" align="left">Borax, Barley alkali, Sajjikshar</td>
                    </tr>
                    <tr>
                        <td width="4%" valign="top" align="left">IX</td>
                        <td width="26%" valign="top" align="left">Lavanvarga</td>
                        <td width="70%" valign="top" align="left">Common salt, Rock salt, Artificial salt prepared from, plant, Salt from lake etc.</td>
                    </tr>
                    <tr>
                        <td width="4%" valign="top" align="left">X</td>
                        <td width="26%" valign="top" align="left">Vishopvishavarg</td>
                        <td width="70%" valign="top" align="left">Out of 18 types of poisons 8 should be used in medicine, which are Vatsanabha (Aconitum ferox), Mustaka, saktuka etc.</td>
                    </tr>
                </table>
                <Typography align='justify' variant='body1' mt={2} color={'GrayText'}>
                    The development of Alchemy along with Taoism ( ancient physics) took a different turn in later centuries starting from 15th century. In 18th century the French scientist Lavoisier defined elements as substances that could not be decomposed by chemical means and firmly established the law of the conservation of mass. He replaced the old system of chemical names (which was still based on alchemical usage) with the rational chemical nomenclature used today. A little later the Swedish chemist J�ns Jakob Berzelius proposed symbolizing atoms of the elements by the initial letters or pairs of letters from their names.
                </Typography>
                <Typography align='justify' variant='body1' color={'GrayText'}>
                    Russian chemist Dmitry Mendeleyev proposed the periodic table of elements, which grouped elements in rows and columns by shared chemical properties. Each element received an atomic number corresponding to its atomic weight. Many elements were unknown in the middle of the 19th century when Mendeleyev made the configuration; subsequent discoveries have led to the completion of the table.
                </Typography>
                <Typography align='justify' variant='body1' color={'GrayText'}>
                    (1 and 2 excerpts are from 'History of Chemistry' Encarta encyclopaedia)
                </Typography>
            </Container>
        </Box>
    );
};

const Component11 = () => {
    return (
        <Box>
            <Container maxWidth="lg">
                <Typography variant='h6' color={'primary'} fontWeight={'normal'}>Measuring system</Typography>
                <Divider />
                <Typography align='justify' variant='body1' mb={2} color={'GrayText'}>
                    The prevalent standard system of weights and measures was existent during the Rasashastra period. It was of two types; Kalinga and Magadha. Kalinga was preferred and used in the Kalinga region, currently Orissa state on the Eastern coast of India while Magadha was preferred and used in Magadha area, currently Bihar state in North India. These two systems are not radically different; but at certain places the texts prefer Magadha over Kalinga.  Sushruta school follows Kalinga system while Charaka school follows the Magadha. The difference between the two ends at the level of ‘Karsha’ and afterwards all the measures are similar. The difference is due to the starting material which differs as Kaling starts off with Gaursarshap (seed of Brassica compasstris) at baseline and Magadha starts off with the size of Paramanu (molecule) at baseline.
                </Typography>
                <Typography align='justify' variant='body1' mb={2} color={'GrayText'}>
                    In the later era Sharangdhar Samhita depicts both types.
                </Typography>
                <Typography align='justify' variant='body1' mb={2} color={'GrayText'}>
                    Types of measurement
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    <ul>
                        <li>Weight - Pautava</li>
                        <li>Volume - Druvaya</li>
                        <li>Length – Payya</li>
                        <li>Time - Kala</li>
                    </ul>
                </Typography>
                <Typography align='justify' fontWeight={'bold'} variant='body1' mb={2} color={'GrayText'}>
                    Weights and Measures for Rasashastra
                </Typography>
                <Typography align='justify' variant='body1' mb={2} color={'GrayText'}>
                    The system is elaborated in Rasaratnasamucchaya where the baseline is an Anu (Atom)
                </Typography>
                <Typography align='justify' variant='body1' mb={2} color={'GrayText'}>
                    For the preparations of various (rasaushadhies) medicines ‘Rasashastriya Mana’ was used. This is because Rasaushadhies act in a very small dose of 4 to 8 milligram and in pharmaceutics drugs like gold and diamond are used judiciously. Therefore the unit value of the measure is a little less than the measure system adapted by Sharangdhar, but the measuring instruments were the same.
                    e.g:
                    <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                        <ul>
                            <li>1 karsha = 72 ratti =720mg. in Rasashastra; whereas</li>
                            <li>1 karsha = 96 ratti =960mg. in Kalinga or Magadha system</li>
                        </ul>
                    </Typography>
                </Typography><Typography align='justify' variant='body1' mb={2} color={'GrayText'}>
                    A comparison chart of Sushruta , Charaka Sharangdhara –Kalinga and Magadha,  Rasaratnsamucchaya is provided along with metric conversions. The actual weight of one ratti is 120 mg is confirmed by conducting one experiment. Based on that one tola is 11.52 gms. All the calculations are done accordingly.
                </Typography>
                <Box>
                    <table className='custom-font-table'>
                        <thead>
                            <tr>
                                <th>Measuring system</th>
                                <th>sushruta</th>
                                <th>charaka</th>
                                <th>sharangadhara magadha</th>
                                <th>sharangadhara kalinga</th>
                                <th>conversion</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td>6 Aṇu = 1 Trūṭi</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td>6 Trūṭi = 1 Likṣā</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td>6 Likṣā = 1 Yūkā</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td>6 Yūkā = 1 Raja</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td></td>
                                <td>30 Paramāṇu = 1 Vaṇīka (Trasareṇu)</td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>6 Vaṇīka = 1 Marīci</td>
                                <td>6 Vaṇīka = 1 Marīci</td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>6 Marīci = 1 Rājikā</td>
                                <td>6 Marīci = 1 Rājikā</td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>3 Rājikā = 1 Raktasarṣapa</td>
                                <td>3 Rājikā = 1 Raktasarṣapa</td>
                                <td></td>
                                <td>6 Raja = 1 Sarṣapa</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td></td>
                                <td>2 Raktasarṣapa = 1 Pītasarṣapa</td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>8 Raktasarṣapa = 1 Taṇḍula</td>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>2 Taṇḍula = 1 Yava (Dhānyamāṣa)</td>
                                <td>8 Pītasarṣapa = 1 Yava (Dhānyamāṣa)</td>
                                <td>12 Gaurasarṣapa = 1 Yava</td>
                                <td>6 Sarṣapa = 1 Yava</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td></td>
                                <td>2 Yava = 1 Guñjā (Raktikā)</td>
                                <td>2 Yava = 1 Guñjā (Raktikā)</td>
                                <td>6 Yava = 1 Guñjā (Raktikā)</td>
                                <td>120 mg</td>
                            </tr>
                            <tr>
                                <td>4 Dhānyamāṣa = 1 Niṣpāva (Aṣṭākā)</td>
                                <td>4 Dhānyamāṣa = 1 Niṣpāva (Aṣṭākā)</td>
                                <td></td>
                                <td></td>
                                <td>2 Guñjā = 1 Niṣpāva</td>
                                <td>240 mg</td>
                            </tr>
                            <tr>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td>2 Guñjā = 1 Valla</td>
                                <td>360 mg</td>
                            </tr>
                            <tr>
                                <td>12 Dhānyamāṣa = 1 Māṣā</td>
                                <td>4 Aṣṭākā = 1 Māṣā</td>
                                <td>6 Guñjā = 1 Māṣā</td>
                                <td>8 Guñjā = 1 Māṣā</td>
                                <td>2 Valla = 1 Māṣā</td>
                                <td>720 mg</td>
                            </tr>
                            <tr>
                                <td>19 Niṣpāva = 1 Dharaṇa (Aṣṭākā)</td>
                                <td>3 Māṣā = 1 Kṣa (Dharaṇa)</td>
                                <td>4 Māṣā = 1 Kṣa (Dharaṇa / Taṇka)</td>
                                <td>4 Māṣā = 1 Kṣa</td>
                                <td>2 Māṣa = 1 Dharaṇa</td>
                                <td>1.440 gms</td>
                            </tr>
                            <tr>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td>6 Māṣa = 1 Gadyaṇa</td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td>2 Dharaṇa = 1 Kṣa (Niṣka / Kalā)</td>
                                <td>2.880 gms</td>
                            </tr>
                            <tr>
                                <td>8 Māṣā = 1 Kola</td>
                                <td>2 Kṣa = 1 Kola (Draṣkāṇa / Vaṭaka / Badara)</td>
                                <td>2 Kṣa = 1 Kola (Draṣkāṇa / Vaṭaka / Badara / Kṣudraka)</td>
                                <td></td>
                                <td>2 Kṣa (Niṣka) = 1 Kola (Vaṭaka)</td>
                                <td>5.76 gms</td>
                            </tr>
                            <tr>
                                <td>2 Kola = 1 Karṣa / Suvarṇa / Akṣa / Badara / Pāṇitala (192 DhānyaMāṣa)</td>
                                <td>2 Kola = 1 Karṣa (90 Guñjā) / Suvarṇa / Akṣa / Biḍālapadaka / Pāṇitala / Picu / Tinduka / Kavalagraha</td>
                                <td>2 Kola = 1 Karṣa (96 Guñjā = 1 Tolakam) / Suvarṇa / Akṣa / Biḍālapadaka / Pāṇitala / Picu / Tinduka / Kavalagraha / Kincitpāṇī / Śoḍaśikā / Karamadhya / Haṃsapada / Udumbara</td>
                                <td>10 Māṣa = 1 Karṣa (80 Guñjā)</td>
                                <td>2 Kola = 1 Karṣa (96 Guñjā) / Niṣkacatuṣṭaya / Udumbara / Pāṇitala / Survaṇa / Kavalagraha / Akṣa / Biḍālapadaka</td>
                                <td>11.52 gms</td>
                            </tr>
                            <tr>
                                <td>2 Karṣa = 1 Śukti</td>
                                <td>2 Karṣa = 1 Śukti / Palārdha / Aṣṭāmikā</td>
                                <td>2 Karṣa = 1 Śukti / Ardhapala / Aṣṭāmikā</td>
                                <td></td>
                                <td>2 Karṣa = 1 Śukti</td>
                                <td>23.04 gms</td>
                            </tr>
                            <tr>
                                <td>4 Karṣa = 1 Pala / Pāṇiśukti</td>
                                <td>2 Śukti = 1 Pala / Muṣṭi / Prakuñca / Caturthikā / Bilva / Āmraśoḍaśikā</td>
                                <td>2 Śukti = 1 Pala ( 4 Tolakam) / Muṣṭi / Prakuñca / Caturthikā / Bilva / Āmra / Śoḍaśī</td>
                                <td></td>
                                <td>2 Śukti = 1 Pala / Muṣṭi / Prakuñca / Bilva</td>
                                <td>46.08 gms</td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>2 Pala = 1 Prasṛta</td>
                                <td>2 Pala = 1 Prasṛta / Prasṛti</td>
                                <td></td>
                                <td>2 Pala = 1 Prasṛta</td>
                                <td>92.16 gms</td>
                            </tr>
                            <tr>
                                <td>4 Pala (2 Prasṛta) = 1 Kuḍava</td>
                                <td>4 Pala (2 Prasṛta) = 1 Kuḍava / Añjali / Aṣṭāmāna</td>
                                <td>4 Pala (2 Prasṛta) = 1 Kuḍava = 16 Tolakam / Añjali / Aṣṭāmāna / ArdhaŚarāva</td>
                                <td></td>
                                <td>2 Prasṛta = 1 Kuḍava / Añjali</td>
                                <td>184.32 gms</td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>2 Kuḍava = 1 Mānikā</td>
                                <td>2 Kuḍava = 1 Mānikā = 32 Tolakam / Śarāva</td>
                                <td></td>
                                <td>2 Kuḍava = 1 Mānikā</td>
                                <td>368.64 gms</td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>4 Kuḍava (2 Śarāva) = 1 Prastha</td>
                                <td>4 Kuḍava (2 Śarāva) = 1 Prastha = 64 Tolakam</td>
                                <td></td>
                                <td>2 Mānikā = 1 Prastha</td>
                                <td>737.28 gms</td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>2 Prastha = 1 Ardhapātra</td>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>4 Kuḍava = 1 Prastha</td>
                                <td>4 Prastha = 1 Āḍhaka / Pātra</td>
                                <td>2 Prastha = 1 Ardhapātra = 128 Tolakam</td>
                                <td></td>
                                <td>2 Prastha = 1 Śubha</td>
                                <td>1.474.56 gms</td>
                            </tr>
                            <tr>
                                <td>2 Prastha = 1 Ardhapātra</td>
                                <td>8 Prastha (2 Āḍhaka) = 1 Kaṃsa</td>
                                <td>4 Prastha = 1 Āḍhaka / Pātra / Bhājana = 256 Tolakam 8 Prastha = 2 Āḍhaka</td>
                                <td></td>
                                <td>2 Śubha = 1 Āḍhaka / Pātraka / Pātra / Bhājana</td>
                                <td>2.949.12 gms</td>
                            </tr>
                            <tr>
                                <td>4 Prastha = 1 Āḍhaka / Pātra</td>
                                <td>4 Āḍhaka (2 Kaṃsa) = 1 Droṇa / Armaṇa / Kalaśa / Ghaṭa / Unmāna</td>
                                <td>4 Āḍhaka (2 Kaṃsa) = 1 Droṇa (1024 Tolakam) / Armaṇa / Kalaśa / Ghaṭa / Unmāna</td>
                                <td></td>
                                <td>4 Āḍhaka = 1 Droṇa / Ghaṭa / Unmāna / Nalvāṭa / Armaṇa / Kumbhaka</td>
                                <td>11.796.48 gms</td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>2 Droṇa = 1 Ūrpa / Kumbha</td>
                                <td>2 Droṇa = 1 Ūrpa / Kumbha (2048 Tolakam)</td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>2 Ūrpa = 1 Goṇā</td>
                                <td>2 Ūrpa = 1 Goṇā = 4096 Tolakam / Droṇī / Vāha</td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>2 Goṇā = 1 Khārī</td>
                                <td>4 Goṇā = 1 Khārī</td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>2 Khārī = 1 Bhārī</td>
                                <td>4 Goṇā = 1 Khārī</td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>4 Khārī (32 Ūrpa) = 1 Vāha</td>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>100 Pala = 1 Tulā</td>
                                <td>100 Pala = 1 Tulā</td>
                                <td>100 Pala = 1 Tulā = 400 Tolakam</td>
                                <td></td>
                                <td>100 Pala = 1 Tulā</td>
                                <td>4.608.00 gms</td>
                            </tr>
                            <tr>
                                <td>20 Tulā = 1 Bhāra</td>
                                <td></td>
                                <td>20 Tulā = 1 Tulā = 400 Tolakam</td>
                                <td></td>
                                <td>40 Tulā = 1 Bhāra</td>
                                <td>18.4320.00 gms</td>
                            </tr>
                            <tr>
                                <td>2000 Pala = 1 Bhāra</td>
                                <td></td>
                                <td>2000 Pala = 1 Bhāra (8000 Tolakam)</td>
                                <td></td>
                                <td>4000 Pala = 1 Bhāra</td>
                                <td>18.4320.00 gms</td>
                            </tr>
                        </tbody>
                    </table>
                </Box>
            </Container>
        </Box>
    )
}

const Component12 = () => {
    return (
        <>
            <Box>
                <Container maxWidth="lg">
                    <Typography variant='h6' color={'primary'} fontWeight={'normal'}>Reference Texts</Typography>
                    <Divider />
                    <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                        <ol>
                            <li>Rasarnavam Nam Rasatantram, edition 3rd, Ed. Dr. S.K. Dixit; B.H.U., Chowkhamba Sanskrit series office, Varanasi, 1995</li>
                            <li>Rasahridayatantram; edition 2nd, Ed. Acharya Daulatram Rasashastri, Chowkhamba publishers, Varanasi, 2001</li>
                            <li>Rasaprakashasudhakar, edition 2nd, Ed. Dr. Siddhinandan Mishra,  Chowkhamba Orientalia, Varanasi, 1998</li>
                            <li>Rasaratnasamuccaya, (Reprint- 1998), published, Meherchand Lacchamandas Publications, Delhi</li>
                            <li>Rasaratnakar Rasayankhanda, edition 2nd Ed. Vaidya Yadavaji Trikamji Acharya, Chaukhamba Amarabharati Prakashan, Varanasi, 1982</li>
                            <li>Rasadhyay, edition 2nd, Ed. Ramakrishna Sharma, Chaukhamba Sanskrit Sansthan, Varanasi, 1982</li>
                            <li>Rasachintamani, edition 1st, Acharya Anantadeva Soori, Chowkhamba Orientalia, Varanasi, 1990</li>
                            <li>Anandakandam, Vol.1, Published, Madras Government. Oriental Series, No. LIX (59), 1952</li>
                            <li>Rasendra Chintamani, edition 1st, Ed. Siddhinandana Mishra, Chowkhamba Orientalia, Varanasi, 2000</li>
                            <li>Rasamanjari, edition 1st, Ed. Siddhinandana Mishra, Chowkhamba Orientalia, Varanasi, 1995</li>
                            <li>Rasakaumudi, edition 1st, Ed. Brahmashankar Mishra, Chowkhamba Vidyabhavan, Varanasi, 1966</li>
                            <li>Rasakamadhenu, Upakaranpada, edition 2nd, Ed. Chudamani Mishra, Chowkhamba Orientalia, Varanasi, 1999</li>
                            <li>Rasakamadhenu, Chikitsapad, edition 2nd, Ed. Jeevaraaj Kalidas Shastri, Chowkhamba Orientalia, Varanasi, 1992</li>
                            <li>Ayurveda Prakash, Ed. Gulraj Sharma Mishra, Chowkhamba Bharati Academy, Varanasi (reprint), 1999</li>
                            <li>Rasatarangini, by Sadananda Sharma, edition 11th , (1979), Ed. Kashinath Shastri, Motilal Banarasidas, Delhi (reprint), 2000</li>
                            <li>Rasendrasar Sangrah, edition 4th, Varanasi, 1976, Ed. Kaviraj Narendranath Mitra, Motilal Banarasidas, Delhi (reprint), 1999</li>
                            <li>Rasasanket Kalika, edition 1st, Ed. Yadavaji Trikamji Acharya, Chowkhamba Amarbharati Prakashan, Varanasi, 1984</li>
                            <li>Lohasarvasvam, edition 1st, Ed. Brahmashankar Mishra, Chowkhamba Vidya Bhavan, Varanasi, 1965</li>
                            <li>The Charaksamhita of Agnivesha, edition 4th, Ed. Vaidya Yadavaji Trikamji Acharya, Munshiram, Manoharlal Publishers Pvt. Ltd., New Delhi, 1992</li>
                            <li>Sushrut Samhita, Ed. Vaidya Yadavaji Trikamaji and Narayanram Acharya, Krishnadas Academy, Varanasi (reprint), Chaukhamba press, Varanasi</li>
                            <li>Ashtangahridaya, Ed. Harishastri Paradakar Vaidya, Krishnadas Academy, Varanasi, Chaukhamba Press, Varanasi, 1995</li>
                            <li>Sharandhar Samhita, Ed. Pt. Parashuramshastri Vidyasagar, Krishnadas Academy (reprint), 2000</li>
                            <li>Bhavaprakash, vol. 1 &2, edition 1st, Prof. K.R. Shrikantha Murthy, Krishnadas Academy, Varanasi</li>
                            <li>Yogaratnakar, vol. 1& 2, Vaidyaraj Datto Ballal Borkar, Shree Gajanan Book Depot (reprint), 1984</li>
                            <li>Rasayogasagar, vol. 1 & 2, Vaidya Pandit Hariprapannaji, Krishnadas Academy, Varanasi (reprint)</li>
                            <li>Bhaishajya Ratnavali, edition 15th, Ed. Rajeshvarduttashastri, Chowkhambha Sanskrit Sansthan, Varanasi (2002)</li>
                            <li>Bharat Bhaishajya Ratnakar, vol. 1 to 5, Nagindas Chhaganlal Shah, B. Jain Publishers (reprint), 1999</li>
                            <li>Sartha Rasaratnakar (Rasakhanda and Rasendrakhanda), Vaidya Datto Ballal Borkar, Shree Gajanan Book Depot (reprint), 1986</li>
                            <li>Choube Duttaram, Brihat Rasarajasundar, edition 3rd, Chowkhamba Orientalia, Varanasi, 2000</li>
                            <li>Mukhopadhyay S. D., Rasajalanidhi, vol. 1 to 5, edition 3rd, Chowkhambha Publishers, Varanasi, 1998</li>
                            <li>Vaishya S, Rasayansar vol. 1 & 2, edition 6th, Krishnadas Academy, Varanasi, 1997</li>
                            <li>Vaidyopadhyay R, Rasendrapuran, Khemraj Shreekrishnadas, Mumbai , 2000</li>
                            <li>Dwivedi V., Rasendra Sambhava, Krishnadas Academy, Varanasi, Chowkhamba Press, Varanasi (reprint), 1997</li>
                            <li>Parashar R., Ratnavijnana (gemology), edition 2nd, Chaukhambha Bharati Academy, Varanasi, 1998</li>
                            <li>Acharya Y. T, Rasamritam, edition 1st, Chaukhambha Sanskrit Santhan, Varanasi, 1998</li>
                            <li>Borkar D. B., Sartha Rasacandamshu OR Rasaratnasangraha, edition 2nd, Shree Gajanan Book Depot, 1983</li>
                            <li>Gupta N., Paradasamhita, Khemraj Shreekrishnadas, Mumbai, 2002</li>
                            <li>Dhamankar P.V., Ayurvediya Aushadhikaran, Dhutpapeshvar Publications Pvt. Ltd.,1964</li>
                            <li>Dvivedi V., Bharatiya Rasashastra, edition 2nd, Shri Sharma Ayurved Mandir, Nagpur, 1987</li>
                            <li>Za C. B., Ayurvediya Rasashastra, Chowkhamba Surabharati Prakashan (reprint), Varanasi, 2000</li>
                            <li>Pandeya B. N., Ayurvediya Rasashastra,  edition 2nd, Chawkhambha Surabharati Prakashan, Varanasi</li>
                            <li>Chatterji P, Rasachikitsa, edition 2nd, Chaukhambha Bharati Academy, Varanasi, 1996</li>
                            <li>Sharma T., Rasamitra, Chowkhambha Sanskrit Series Office, Varanasi, 2001</li>
                            <li>Desai V.G., Bharatiya Rasashastra, Shree Gajanan Book Depot</li>
                            <li>Ayurveda Sarsamgraha, edition 18th, Shree Baidyanath Ayurveda Bhavan, 1996</li>
                            <li>Acharya Y. T., Siddhayog Samgrah, Ayurvidya Mudranalaya, Pune</li>
                            <li>Mishra S. N., Ayurvediya Rasashastra,Ed. 20th , Chowkhambha Orientalia, Varanasi, 2002</li>
                            <li>Dvivedi V. M., Parad Vidnyaniyam, edition 3rd, Shree Sharma Ayurveda Mandir, Madhya Pradesh, 1997</li>
                            <li>Phadake G. A., Siddhoshadhisangraha, edition 3rd, 1997</li>
                            <li>Gune G., Ayurvediya Aushadhigunadharmashastra, vol. 1, edition 5th, Bhishagvilas Pustakmala, Pune, 1972</li>
                            <li>Kulkarni S.D., Rasoushadhi Nirman, edition 1st, Continental Prakashan, 1981</li>
                            <li>Joshi Venimadhav et al, Ayurvediya Mahakosh Arthat Ayurvediya Shabdakosh, Maharashtra Rajya Sahitya And Sanskruti Mandal, Mumbai, 1968.</li>
                            <li>Williams Monier , A Sanskrit- English Dictionary, Motilal Banarasidas Publishers Pvt. Ltd., Delhi (reprint), 1995</li>
                            <li>Johnsen Ole, Photographic Guide To Minerals Of The World, Oxford University Press, UK, 2002.</li>
                            <li>Bauer J., Minerals, Rocks And Precious Stones, English ed, Blitz Edition, U K.,1998</li>
                            <li>Bruno Sabelli, Guide To Shells, Ed. Harold S. Feinberg, Simon and Schuster Inc., New York, 1998.</li>
                            <li>Oliever A. P. H., The Hamlyn Guide To Shells, Hamlyn Publications, U.K. 1989.</li>
                            <li>Simon & Schusters, Rocks And Minerals, Simon & Schusters Inc. New York, 1996.</li>
                            <li>Simon & Schuster’s Guide To Gems And Precious Stones, Ed. Kennie Lyman, Simon & Schusters Inc. New York, 1986.</li>
                            <li>Rutley’s Element’s Of Minerology, edition 27th, CBS Publishers & Distributors (reprint), New Delhi, 2001.</li>
                            <li>Peter Korbel & Milan Novak, The Complete Encyclopedia Of Minerals, Grange Books, UK, 2001.</li>
                            <li>The New Penguin Thesaurus, Ed. Rosalind Fergusson, Martin Manser, David Pickering, Penguin Books, 2000.</li>
                            <li>Goodman & Gilman’s The Pharmacological Basic Of Therapeutics, edition 10th, Ed. Joel G. Hardman, Lee E. Limbird, McGrew-Hill Medical Publishing Division, USA, 2001.</li>
                            <li>Reverse Dictionary, Reader’s Digest, The Reader’s Digest Association Limited, 2002</li>
                        </ol>
                    </Typography>
                </Container>
            </Box>
        </>
    )
}

const Component13 = () => {
    return (
        <Box>
            <Container maxWidth="lg" >
                <Typography variant='h6' color={'primary'} fontWeight={'normal'}>The important concepts in Rasashastra</Typography>
                <Divider />
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'bold'}>Shodhan</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Most of the drugs in the repertory of Rasashastra are of in-organic nature and toxic to the body. To convert these into medicines each one has to undergo some process. Shodhan is generally the first step in the process ladder by which the drug or element is subjected to a particular treatment depending on the nature of the drug.
                    Literal meaning of the word 'Shodhan' is 'a process to detoxify the minerals and metals to enable their use in human beings.'
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Objectives</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Shodhan is associated with three effects on the drugs
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'}>
                    <ul>
                        <li>Shodhan brings about the elimination of the toxicity of the drug to such an extent that it is devoid of its harmful effects on the body. Some of the important drugs like Gandhaka, gairika are used after shodhan as no further process is required.</li>
                        <li>The drugs are made acceptable to the body.</li>
                        <li>Mechanical breakdown of the drug takes place which enables further process.</li>
                    </ul>
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Methods</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    There are some basic procedures which are listed below
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'}>
                    <ul>
                        <li>Dhavan- washing with water as in Cowrie, Conch etc</li>
                        <li>Bharjan - frying with little amount of fatty substance e.g. Gairika with Goghrita</li>
                        <li>Mardan or Bhavan - trituration of the drug with liquid medium e. g. Hingula with juice of fresh zinzibar officinalis</li>
                        <li>Nirvap - Dipping the red hot material in any liquid medium e.g. biotite mica in Cow's urine</li>
                        <li>Dhalan- melting the drug and pouring it through filter into liquid medium e. g. sulfur in Cow-milk</li>
                        <li>Sinchan- Sprinkling the liquid on red hot drug e.g. diamond using horse urine</li>
                        <li>Swedan - Boiling the drug tied in a bag of silk cloth in liquid medium e. g. Vimal in triphala quath</li>
                        <li>Evaporation - Heating only the drug in an iron pan, e.g. Kankshi</li>
                    </ul>
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Shodhan does not at all mean 'making the element chemically pure'. Therefore in the database the word 'Shodhan" indicates "detoxification" and not purification.
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'bold'}>Maran or Bhasmikaran</Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Definition</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    The Maran is derived from the Sanskrit root 'Mri' which means 'to die'. Literally 'maran' is to kill. The term is used for the process which brings about the desired change in the raw minerals and metals. This is the second step in the process ladder as only 'shuddha' drugs are subjected to 'Maran'. The end product manufactured in the process is called 'Bhasma'; hence it is also termed as 'Bhasmikaran'.s
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    The word 'Bhasma' is a noun generated from the Sanskrit roots viz. "Bhas" to shine, to glitter, to bear luster and the prefix "Sma" indicates past tense. Thus the word elaborates that 'Bhasma is the lusterless, lightweight, smooth and fine end product prepared from originally lustrous, heavy and hard substance.
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Objectives</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    A mineral or metal is converted into the bhasma to decrease it's toxicity, to enhance potency and to increase efficacy.
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    To alter the state of a metal by evolving a completely different set of the physical, chemical and biological properties.
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Methods</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Medicinal plants are selected to bring about this change considering Panchbhautika constitution of both, metal and the plant. Depending on the desired efficacy of the end product five types of Bhasma are prepared using specific substances which are categorized as follows:
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'}>
                    <ul>
                        <li>Metal + Mercury bhasma/Rasasindoora.</li>
                        <li>Metal + Herbs</li>
                        <li>Metal + Arsenicals</li>
                        <li>Metal + Natural alkalis, salts, acids.</li>
                        <li>Metal + Antagonist metal.</li>
                    </ul>
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    These are graded from best to toxic or undesirable.
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>General Procedure</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Shuddha drug is triturated with juice or decoction of herbs, made into tablets which are dried and sealed in a container in presence of some amount of air. Further the drug in sealed container is heated using specific type & amount of fuel for a particular length of time in specially build hearths or pits. The heat process is termed 'puta'. Starting from trituration by one drug or many, till one Puta; completes one cycle. Number of repetition i. e. 'puta' is decided till desired quality achievement.
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Confirmatory tests</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'}>
                    The finished product has to comply with the confirmatory tests which are listed below
                    1. Physical - Organoleptic
                    <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'}>
                        <ul>
                            <li>Shabda - Sound</li>
                            <li>Sparsh - Feel/Touch</li>
                            <li>Roop - Appearance</li>
                            <li>Rasa - Taste</li>
                            <li>Gandha - Odour</li>
                        </ul>
                    </Typography>
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'}>
                    General tests: Common to all Bhasmas.
                    <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'}>
                        <ul>
                            <li>V¡ritara - The Bhasma which floats on water is termed as V¡ritara.</li>
                            <li>Rekhapurnata - The Bhasma is rubbed between the thumb and forefinger and wiped off. If some traces of the bhasma are left in the finger lines, bhasma is considered rekhapurna.</li>
                            <li>Apunarbhava - The Bhasma when mixed with Mitrapanchaka and heated at high temperature, there should not be any change in its physical properties. The bhasma should not regain its original state. e.g; Suvarnabhasma can not be converted to Gold again.</li>
                            <li>Uttama (syn.- Unam) - The Bhasma is sprinkled on water and a rice or wheat grain is glided on it. It floats on the bhasma like a swan. Test is termed as Uttama.</li>
                            <li>Laghuta - Light in weight. Opposite to its original heaviness.</li>
                            <li>Sooksmata - Very small particle size. Fine particles.</li>
                        </ul>
                    </Typography>
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'}>
                    Specific tests - Developed for specific Bhasmas.
                    <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'}>
                        <ul>
                            <li>Niruttha - The Bhasma is heated at high temperature in a Koshthi along with measured quantity of silver. At the end of the process, the quantity of silver should not increase. This is Niruttha pariksha.</li>
                            <li>Avami - Administration of Bhasma in smaller dose should not cause nausea, salivation and such other signs. This test should be carried out for Bhasmas of all the metals.</li>
                            <li>Amlapariksha - Lime juice or any other sour drug is dropped on bhasma. If the color of lime juice changes to that of blue vitriol, the bhasma is considered as Apakva (semifinished). Same test is carried out using sour curd. Bhasma is kept in a brass vessel containing sour curd and if color of the curd changes; the bhasma is considered Apakva.</li>
                            <li>Nirdhuma - Semifinished Bhasma produces fumes when subjected to flame test. Such bhasma should not be used in medicine and should be subjected to Puta again.</li>
                            <li>Niswadu - Bhasma should be tasteless. If Bhasma has any taste, it is considered as semifinished and should be subjected to Puta again.</li>
                            <li>Nishachandra - The sparkling particles (Candrika) in a Bhasma indicate a semifinished product. The Bhasma causes Meha (Diabetes syndrome) and impaired digestive function. Many heavy metals get deposited in kidney which leads to kidney failure. Hence it should not be administered. Test is applicable to Abhraka, Suvarna (gold), Rajata (silver), Makshika (pyrite) bhasma etc.</li>
                        </ul>
                    </Typography>
                </Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Shodhan does not at all mean 'making the element chemically pure'. Therefore in the database the word 'Shodhan" indicates "detoxification" and not purification.
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Packaging and Storage</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    The bhasma should be packed in airtight containers having correct labels and stored separately at a secure place.
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Shelf life</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    The guidelines suggest that bhasmas have a very long shelf life as these are very stable if stored properly.
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Efficacy and Toxicity</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    The bhasma is a very potent medicine effective in small dose of 4mg to 125 mg. The range of pharmacological actions is very vast and depends on the nature of the drug and process.
                    Improperly processed bhasma or incomplete bhasma does exhibit toxic effects on the body. These are recorded in each monograph. To combat the toxicity appropriate antidotes with dose and duration are also elaborated.
                </Typography>

                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'bold'}>Druti</Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Definition</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Metals and minerals which are in solid state under normal temperature and pressure conditions undergo a change of state when mixed with various drugs and heated at high temperature. They remain in the liquid state under normal temperature and pressure conditions after the process. This is termed as Druti of that particular drug.
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Methods</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    There is no generalized method as such but specific procedure is elaborated at respective places. There are two basic methods although; garbhadruti and bhahyadruti. Garbhadruti means liquification of any drug after it is mixed with mercury while bahyadruti means a drug is liquified first and then is mixed with mercury.
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Confirmatory Tests of a typical Druti</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'}>
                    <ul>
                        <li>Nirlepatva (Should not stick to any type of container)</li>
                        <li>Drutatva (Liquid state)</li>
                        <li>Tejastva (Lustrous)</li>
                        <li>Laghuta (Light weight)</li>
                        <li>Sutena Asanyoga (Should not mix with mercury)</li>
                    </ul>
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Uses</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Druti is better in effect and efficacy as compared to Bhasma and Sattva.
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'bold'}>Sattva</Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Definition</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    The extract of a mineral or ore by employing a particular procedure and using specific drugs is termed as Sattva of the mineral.
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>General Procedure</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Satva is extracted from an ore by mixing it with drugs from Kshara Varga, Amla varga and Dravaka Gana. The mixture is heated at high temperature in a Koshthi Yantra. Extract obtained at the end of the process is called Satva.
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Confirmatory Tests</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    Generally appearance confirms the quality of Sattva.
                    The skill develops through experience.
                </Typography>
                <Typography mt={1} variant='subtitle1' color={'GrayText'} fontWeight={'medium'}>Uses</Typography>
                <Typography textAlign={'justify'} color={'GrayText'} fontWeight={'normal'} mb={2}>
                    It is better to Bhasma.
                </Typography>
            </Container>
        </Box>
    )
}

function Title({ title }) {
    return (
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            style={{ width: '100%' }}
        >
            <Typography
                variant='h6'
                fontSize={17}
                fontStyle={'oblique'}
                fontWeight={'normal'}
                letterSpacing={0}
                color={'GrayText'}
            >
                {title}
            </Typography>
        </Box>
    );
}


export const Faq = () => {

    const [expanded, setExpanded] = React.useState(false);

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };

    const accordionData = [
        { panel: 'panel1', title: <Title title={'Origin of Rasashastra'} />, content: <Component1 /> },
        { panel: 'panel2', title: <Title title={'Rasashastra - A Medical Branch'} />, content: <Component2 /> },
        { panel: 'panel3', title: <Title title={'Mercury - An Important Drug'} />, content: <Component3 /> },
        { panel: 'panel4', title: <Title title={'Processing Methods and Regulatory Aspects'} />, content: <Component4 /> },
        { panel: 'panel5', title: <Title title={'Administration of Medicine'} />, content: <Component5 /> },
        { panel: 'panel6', title: <Title title={'Literature of Rasashastra'} />, content: <Component6 /> },
        { panel: 'panel7', title: <Title title={'Current Scenario of Rasashastra'} />, content: <Component7 /> },
        { panel: 'panel8', title: <Title title={'Mercury - An Overview'} />, content: <Component8 /> },
        { panel: 'panel9', title: <Title title={'Rasashala'} />, content: <Component9 /> },
        { panel: 'panel10', title: <Title title={'Classification of Rasadrugs'} />, content: <Component10 /> },
        { panel: 'panel11', title: <Title title={'Measuring system'} />, content: <Component11 /> },
        { panel: 'panel12', title: <Title title={'Reference Texts (Bibliography)'} />, content: <Component12 /> },
        { panel: 'panel13', title: <Title title={'The important concepts in Rasashastra'} />, content: <Component13 /> },
    ];

    return (
        <ThemeProvider theme={theme}>
            <Container maxWidth="xl" style={{ marginTop: "3vh" }}>
                <Card
                    sx={{
                        padding: '3vh',
                        paddingTop: '3vh',
                        borderRadius: '30px',
                    }}
                    elevation={10}
                >
                    <Typography
                        variant="h5"
                        align="center"
                        color={'primary'}
                        sx={{ textAlign: "center" }}
                        gutterBottom
                        mb={3}
                        fontWeight={'normal'}
                        letterSpacing={4}
                    >
                        FAQ
                    </Typography>

                    <Box>
                        {accordionData.map((item, index) => (
                            <Accordion
                                key={index}
                                sx={{ mb: 1 }}
                                expanded={expanded === item.panel}
                                onChange={handleChange(item.panel)}
                                style={{
                                    boxShadow: '0px 1px 10px rgba(255, 77, 77, 0.5)',
                                    borderRadius: '15px'
                                }}
                            >
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls={`${item.panel}-content`}
                                    id={`${item.panel}-header`}
                                    style={{
                                        borderRadius: '10px 10px 0 0'
                                    }}
                                >
                                    {item.title}
                                </AccordionSummary>
                                <AccordionDetails>
                                    {item.content}
                                </AccordionDetails>
                            </Accordion>
                        ))}
                    </Box>
                </Card>
            </Container>
        </ThemeProvider>
    );
};
