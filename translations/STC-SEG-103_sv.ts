<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="sv">
<context>
    <name>TutorialMaker</name>
    <message>
        <location filename="text_dict_default.json" line="8"/>
        <source>AI-based Segmentation in 3D Slicer</source>
        <extracomment>0_TextBox_0</extracomment>
        <translation>AI-baserad segmentering i 3D Slicer</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="10"/>
        <source>Sonia Pujol, Ph. D. 
Brigham and Women&apos;s Hospital,
Harvard Medical School
Boston, MA</source>
        <extracomment>0_TextBox_1</extracomment>
        <translation>Sonia Pujol, PhD
Brigham and Women’s Hospital
Harvard Medical School
Boston, MA</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="12"/>
        <source>Slicer Ribeirão Preto Workshop
June 30, 2025</source>
        <extracomment>0_TextBox_3</extracomment>
        <translation>Slicer-workshop i Ribeirão Preto
30 juni 2025</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="14"/>
        <location filename="text_dict_default.json" line="18"/>
        <source>Manual vs AI-powered Segmentation</source>
        <extracomment>1_TextBox_0
----------
2_TextBox_0</extracomment>
        <translation>Manuell segmentering jämfört med AI-driven segmentering</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="16"/>
        <source>Medical images have traditionally been manually segmented, which is a time-consuming process that requires intensive effort by radiologists and is subject to inter-reader variability.</source>
        <extracomment>1_TextBox_1</extracomment>
        <translation>Medicinska bilder har traditionellt segmenterats manuellt. Det är en tidskrävande process som kräver stora arbetsinsatser av radiologer, och resultaten kan variera mellan olika bedömare.</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="20"/>
        <source>In the past decade, image segmentation has been powered by the development of deep learning algorithms (e.g. nnUnet by the German Cancer Research Center (DKFZ)/Helmholtz Research).


AI-powered segmentation tools can reduce the segmentation time and provide more reproducible results.</source>
        <extracomment>2_TextBox_1</extracomment>
        <translation>Under det senaste decenniet har utvecklingen av algoritmer för djupinlärning drivit på bildsegmenteringen, till exempel nnU-Net från tyska cancerforskningscentret (DKFZ)/Helmholtz Research.


AI-baserade segmenteringsverktyg kan korta ner segmenteringstiden och ge mer reproducerbara resultat.</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="22"/>
        <source>AI Terminology</source>
        <extracomment>3_TextBox_0</extracomment>
        <translation>AI-terminologi</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="24"/>
        <source>A Model is an AI algorithm that was trained to perform a specific task (e.g. brain tumor segmentation model).

The Weights of an AI model are small numbers that determine how much importance the model gives to different image features.

During the Training phase, a model learns patterns from data labelled by experts and adjusts its weights to improve its predictions.

During the Validation/Test phase, the model is evaluated on a separate set of data not used during the Training phase.

During Inference, the model is applied to new datasets to perform the specific task it was trained for.</source>
        <extracomment>3_TextBox_1</extracomment>
        <translation>En modell är en AI-algoritm som tränats för en viss uppgift, till exempel att segmentera hjärntumörer.

Vikterna i en AI-modell är små tal som anger hur stor betydelse modellen tillmäter olika bildegenskaper.

Under träningsfasen lär sig modellen mönster från data som experter har märkt upp och justerar vikterna för att förbättra sina prediktioner.

Under validerings- och testfasen utvärderas modellen på en separat datamängd som inte användes under träningen.

Under inferensfasen tillämpas modellen på nya datamängder för att utföra den uppgift den tränats för.</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="26"/>
        <source>3D Slicer AI Tutorial</source>
        <extracomment>4_TextBox_0</extracomment>
        <translation>AI-handledning för 3D Slicer</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="28"/>
        <source>This tutorial focuses on running inference tasks using various pre-trained AI models for automated segmentation of anatomical and pathological structures.</source>
        <extracomment>4_TextBox_1</extracomment>
        <translation>Den här handledningen visar hur du kör inferens med olika förtränade AI-modeller för automatisk segmentering av anatomiska strukturer och sjukliga förändringar.</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="30"/>
        <location filename="text_dict_default.json" line="34"/>
        <source>MONAIAuto3DSeg Slicer extension</source>
        <extracomment>5_TextBox_0
----------
6_TextBox_0</extracomment>
        <translation>MONAIAuto3DSeg-insticksmodulen för Slicer</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="32"/>
        <source>This tutorial uses the pre-trained models of the MONAIAuto3DSeg Slicer extension.


The tool is designed to work on laptops or on average desktop computer without a GPU.</source>
        <extracomment>5_TextBox_1</extracomment>
        <translation>Den här handledningen använder de förtränade modellerna i MONAIAuto3DSeg-insticksmodulen för Slicer.


Verktyget är utformat för att fungera på bärbara datorer och vanliga stationära datorer utan grafikkort.</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="36"/>
        <source>Multiple modalities Support (CT, MRI).


Multiple anatomies (head, thorax, abdomen, pelvis, etc.).


Multiple pathologies (tumor, hemorrhage, edema).</source>
        <extracomment>6_TextBox_1</extracomment>
        <translation>Stöd för flera bildmodaliteter (DT, MR).


Flera anatomiska områden (huvud, bröstkorg, buk, bäcken med mera).


Flera sjukliga förändringar (tumör, blödning, ödem).</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="38"/>
        <source>Slicer AI Tutorial: Segmentation Tasks</source>
        <extracomment>7_TextBox_0</extracomment>
        <translation>Slicer AI-handledning: segmenteringsuppgifter</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="40"/>
        <source>Segmentation Task #1: Prostate 


Segmentation Task #2: Brain Glioma 


Segmentation Task #3: Whole Body Segmentation</source>
        <extracomment>7_TextBox_1</extracomment>
        <translation>Segmenteringsuppgift 1: prostata


Segmenteringsuppgift 2: gliom i hjärnan


Segmenteringsuppgift 3: helkroppssegmentering</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="42"/>
        <source>AI Segmentation Task #1: Prostate</source>
        <extracomment>8_TextBox_0</extracomment>
        <translation>AI-segmenteringsuppgift 1: prostata</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="44"/>
        <source>AI-based Segmentation of Peripheral Zone (PZ) and Transition Zone (TZ) of the prostate on T2-weighted MRI Images.


Dataset:
msd_prostate_01-t2
msd_prostate_01-adc</source>
        <extracomment>9_TextBox_1</extracomment>
        <translation>AI-baserad segmentering av prostatans perifera zon (PZ) och övergångszon (TZ) i T2-viktade MR-bilder.


Datamängd:
msd_prostate_01-t2
msd_prostate_01-adc</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="46"/>
        <source>Click on Add Data in the Welcome to Slicer module

Click on Choose Directory to Add and browse to the location of the Slicer datasets

Select the dataset3_ProstateMRI and click on Open</source>
        <extracomment>10_TextBox_1</extracomment>
        <translation>Klicka på ”Lägg till data” i modulen ”Välkommen till Slicer”.

Klicka på ”Välj katalog att lägga till” och bläddra till katalogen med Slicers datamängder.

Välj datamängden ”dataset3_ProstateMRI” och klicka på ”Öppna”</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="48"/>
        <source>Slicer loads the prostate MRI dataset</source>
        <extracomment>11_TextBox_0</extracomment>
        <translation>Slicer läser in MR-datamängden för prostata</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="50"/>
        <source>Click on Welcome to Slicer in the Modules&apos; menu and browse to the category Segmentation

Select the MONAIAuto3DSeg module</source>
        <extracomment>12_TextBox_0</extracomment>
        <translation>Öppna modullistan i Slicer och gå till kategorin ”Segmentering”.

Välj modulen MONAIAuto3DSeg</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="52"/>
        <source>Enter the model&apos;s name Prostate in the Segmentation model menu</source>
        <extracomment>13_TextBox_0</extracomment>
        <translation>Ange modellnamnet ”Prostate” i menyn ”Segmenteringsmodell”</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="54"/>
        <source>Select the model Prostate - Multisequence</source>
        <extracomment>13_TextBox_1</extracomment>
        <translation>Välj modellen Prostate - Multisequence</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="56"/>
        <source>Enter the Input T2 volume msd-prostate-01-t2 and the Input ADC volume msd-prostate-01-adc</source>
        <extracomment>14_TextBox_0</extracomment>
        <translation>Ange indatavolymen T2 msd-prostate-01-t2 och indatavolymen ADC msd-prostate-01-adc</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="58"/>
        <source>Click on Create new segmentation on Apply</source>
        <extracomment>14_TextBox_1</extracomment>
        <translation>Klicka på ”Skapa ny segmentering” under ”Tillämpa”</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="60"/>
        <source>Slicer starts the inference</source>
        <extracomment>15_TextBox_0</extracomment>
        <translation>Slicer startar inferensen</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="62"/>
        <source>Slicer shows the results of the AI-based prostate segmentation</source>
        <extracomment>16_TextBox_0</extracomment>
        <translation>Slicer visar resultaten av AI-segmenteringen av prostatan</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="64"/>
        <source>AI Segmentation Task #2: Brain Glioma</source>
        <extracomment>17_TextBox_0</extracomment>
        <translation>AI-segmenteringsuppgift 2: gliom i hjärnan</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="66"/>
        <source>AI-based Segmentation of Neoplasm, Necrosis and Edema in Brain MRI images.


Datasets:
1) BraTS-GLI_00005-000-t1n (T1-weighted)
2) BraTS-GLI_00005-000-t1c (T1-weighted post-Gd)
3) BraTS-GLI_00005-000-t2w (T2-weighted)
4) BraTS-GLI_00005-000-t2f (T2-FLAIR )</source>
        <extracomment>18_TextBox_1</extracomment>
        <translation>AI-baserad segmentering av tumörer, nekros och ödem i MR-bilder av hjärnan.


Datamängder:
1) BraTS-GLI_00005-000-t1n (T1-viktad)
2) BraTS-GLI_00005-000-t1c (T1-viktad efter gadolinium)
3) BraTS-GLI_00005-000-t2w (T2-viktad)
4) BraTS-GLI_00005-000-t2f (T2-FLAIR)</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="68"/>
        <source>Click on Add Data in the Welcome to Slicer module

Click on Choose File(s) to Add and browse to the location of the Slicer datasets

In the subdirectory dataset4_BrainMRI_Glioma, select the four datasets BraTS-GLI-00006-t1c.nii.gz, BraTS-GLI-00006-t1n.nii.gz, BraTS-GLI-00006-t2f.nii.gz, BraTS-GLI-00006-t2w.nii.gz

Click on Open</source>
        <extracomment>19_TextBox_1</extracomment>
        <translation>Klicka på ”Lägg till data” i modulen ”Välkommen till Slicer”

Klicka på ”Välj fil(er) att lägga till” och bläddra till katalogen med Slicers datamängder

I underkatalogen dataset4_BrainMRI_Glioma väljer du de fyra datamängderna BraTS-GLI-00006-t1c.nii.gz, BraTS-GLI-00006-t1n.nii.gz, BraTS-GLI-00006-t2f.nii.gz och BraTS-GLI-00006-t2w.nii.gz

Klicka på ”Öppna”</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="70"/>
        <source>Select the module MONAIAuto3DSeg and enter the model&apos;s name Brain Tumor Segmentation in the Segmentation model menu</source>
        <extracomment>20_TextBox_0</extracomment>
        <translation>Välj modulen MONAIAuto3DSeg och ange modellnamnet ”Brain Tumor Segmentation” i menyn ”Segmenteringsmodell”</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="72"/>
        <source>Select the model Brain Tumor Segmentation (BRATS) GLI</source>
        <extracomment>20_TextBox_1</extracomment>
        <translation>Välj modellen Brain Tumor Segmentation (BRATS) GLI</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="74"/>
        <source>Enter the input volumes as follows:

Input T2F volume: BraTS-GLI_00005-000-t2f
Input T1C volume: BraTS-GLI_00005-000-t1c
Input T1N volume: BraTS-GLI_00005-000-t1n
Input T2W volume: BraTS-GLI_00005-000-t2w


Click on Create new Segmentation on Apply

Click on Apply to start the segmentation</source>
        <extracomment>21_TextBox_0</extracomment>
        <translation>Ange indata enligt följande:

Indatavolym T2F: BraTS-GLI_00005-000-t2f
Indatavolym T1C: BraTS-GLI_00005-000-t1c
Indatavolym T1N: BraTS-GLI_00005-000-t1n
Indatavolym T2W: BraTS-GLI_00005-000-t2w


Klicka på ”Skapa ny segmentering” under ”Tillämpa”

Klicka på ”Tillämpa” för att starta segmenteringen</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="76"/>
        <source>Slicer starts running the inference task

Once the segmentation is done, &apos;Processing finished&apos; appears in the Slicer GUI</source>
        <extracomment>22_TextBox_1</extracomment>
        <translation>Slicer startar inferensen.

När segmenteringen är klar visas ”Bearbetningen är klar” i Slicers användargränssnitt</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="78"/>
        <source>Click on Show 3D to display the 3D segments in the 3D Viewer</source>
        <extracomment>23_TextBox_1</extracomment>
        <translation>Klicka på ”Visa 3D” för att visa 3D-segmenten i 3D-visaren</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="80"/>
        <source>AI Segmentation Task #3: Whole Body Segmentation</source>
        <extracomment>24_TextBox_0</extracomment>
        <translation>AI-segmenteringsuppgift 3: helkroppssegmentering</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="82"/>
        <source>AI-based Segmentation of the whole body.


Dataset:
CT_ThoraxAbdomen</source>
        <extracomment>25_TextBox_1</extracomment>
        <translation>AI-baserad helkroppssegmentering.


Datamängd:
CT_ThoraxAbdomen</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="84"/>
        <source>In the Add DICOM Data module, select the Patient patient1 and double click onthe image CT_Thorax_Abdomen to load it in Slicer</source>
        <extracomment>26_TextBox_0</extracomment>
        <translation>I modulen ”Lägg till DICOM-data” väljer du patienten patient1 och dubbelklickar på bilden CT_Thorax_Abdomen för att läsa in den i Slicer</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="86"/>
        <source>Select the module MONAIAuto3DSeg and enter the model&apos;s name Whole Body Segmentation in the Segmentation model menu</source>
        <extracomment>27_TextBox_0</extracomment>
        <translation>Välj modulen MONAIAuto3DSeg och ange modellnamnet ”Whole Body Segmentation” i menyn ”Segmenteringsmodell”</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="88"/>
        <source>Select the model Whole Body Segmentation TS1-quick</source>
        <extracomment>27_TextBox_1</extracomment>
        <translation>Välj modellen Whole Body Segmentation TS1-quick</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="90"/>
        <source>Select the input Volume 6:CT_Thorax_Abdomen,

Click on Create new Segmentation on Apply

Click on Apply to start the segmentation</source>
        <extracomment>28_TextBox_0</extracomment>
        <translation>Välj indatavolymen Volume 6:CT_Thorax_Abdomen

Klicka på ”Skapa ny segmentering” under ”Tillämpa”

Klicka på ”Tillämpa” för att starta segmenteringen</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="92"/>
        <source>Slicer displays the results of the AI-based segmentation using the Whole Body Segmentation TS1-quick</source>
        <extracomment>29_TextBox_0</extracomment>
        <translation>Slicer visar resultaten av AI-segmenteringen med modellen Whole Body Segmentation TS1-quick</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="94"/>
        <source>Conclusion</source>
        <extracomment>30_TextBox_0</extracomment>
        <translation>Slutsats</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="96"/>
        <source>The 3D Slicer MONAIAuto3DSeg extension provides fast AI-based segmentation of anatomical and pathological structures.


The module can run on standard laptop and desktop computers with no GPU.</source>
        <extracomment>30_TextBox_1</extracomment>
        <translation>MONAIAuto3DSeg-insticksmodulen för 3D Slicer möjliggör snabb AI-baserad segmentering av anatomiska strukturer och sjukliga förändringar.


Modulen kan köras på vanliga bärbara och stationära datorer utan grafikkort.</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="98"/>
        <source>Acknowledgements</source>
        <extracomment>31_TextBox_0</extracomment>
        <translation>Tack</translation>
    </message>
    <message>
        <location filename="text_dict_default.json" line="100"/>
        <source>The 3D Slicer internationalization project and the 3D Slicer for Latin America project have been made possible through funding by the Chan Zuckerberg Initiative.</source>
        <extracomment>31_TextBox_1</extracomment>
        <translation>Internationaliseringsprojektet för 3D Slicer och projektet 3D Slicer för Latinamerika har möjliggjorts genom finansiering från Chan Zuckerberg Initiative.</translation>
    </message>
</context>
</TS>
