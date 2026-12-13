<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="sv">
<context>
    <name>SlicerRadiomics</name>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="29"/>
        <source>Radiomics</source>
        <translation>Radiomik</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="38"/>
        <source>
    This is a scripted loadable module bundled in the SlicerRadomics extension.
    It gives access to the radiomics feature calculation classes implemented in pyradiomics library.
    See more details at http://pyradiomics.readthedocs.io/.
    </source>
        <translation>
    Detta är en skriptbaserad modul som kan läsas in och ingår i tillägget SlicerRadiomics.
    Den ger tillgång till klasser för beräkning av egenskaper inom radiomik som finns i PyRadiomics-biblioteket.
    Mer information finns på http://pyradiomics.readthedocs.io/.
    </translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="48"/>
        <source>
    This work was partially supported by NIH/NCI ITCR program grant U24 CA194354.
    </source>
        <translation>
    Detta arbete fick delvis stöd av forskningsbidraget U24 CA194354 från NIH/NCI ITCR-programmet.
    </translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="101"/>
        <source>Run the algorithm.</source>
        <translation>Kör algoritmen.</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="132"/>
        <source>Select Input Volume and Segmentation</source>
        <translation>Välj indatavolym och segmentering</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="149"/>
        <source>Pick the input image for the feature calculation.</source>
        <translation>Välj indatabild för beräkning av egenskaper.</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="150"/>
        <source>Input Image Volume: </source>
        <translation>Indatavolym: </translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="165"/>
        <source>Pick the regions for feature calculation - defined by a segmentation or labelmap volume node.</source>
        <translation>Välj de områden som ska användas vid beräkning av egenskaper. Områdena definieras av en segmentering eller en volymnod med etikettkarta.</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="166"/>
        <source>Input regions: </source>
        <translation>Indataområden: </translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="171"/>
        <source>Extraction Customization</source>
        <translation>Anpassning av extraktion</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="182"/>
        <source>Manual Customization</source>
        <translation>Manuell anpassning</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="187"/>
        <source>Parameter File Customization</source>
        <translation>Anpassning av parameterfil</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="203"/>
        <source>Feature Classes</source>
        <translation>Egenskapsklasser</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="209"/>
        <source>Features:</source>
        <translation>Egenskaper:</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="232"/>
        <source>Toggle Features:</source>
        <translation>Växla egenskaper:</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="234"/>
        <source>All Features</source>
        <translation>Alla egenskaper</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="236"/>
        <source>Calculate all feature classes.</source>
        <translation>Beräkna alla egenskapsklasser.</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="238"/>
        <source>No Features</source>
        <translation>Inga egenskaper</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="240"/>
        <source>Calculate no feature classes.</source>
        <translation>Beräkna inga egenskapsklasser.</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="246"/>
        <source>Resampling and Filtering</source>
        <translation>Omsampling och filtrering</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="255"/>
        <source>Three floating-point numbers separated by comma defining the resampled pixel size (mm).</source>
        <translation>Tre flyttal avgränsade med kommatecken som anger den omsamplade pixelstorleken (mm).</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="255"/>
        <source>Resampled voxel size</source>
        <translation>Voxelstorlek efter omsampling</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="261"/>
        <source>Laplacian of Gaussian filter kernel sizes (mm), separated by comma. If empty, no LoG filtering will be applied.</source>
        <translation>Kärnstorlekar (mm) för Laplace-Gauss-filtret, avgränsade med kommatecken. Om fältet lämnas tomt används ingen LoG-filtrering.</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="261"/>
        <source>LoG kernel sizes</source>
        <translation>LoG-kärnstorlekar</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="268"/>
        <source>If checked, PyRadiomics will calculate features on the image after applying wavelet transformation</source>
        <translation>Om alternativet är markerat beräknar PyRadiomics egenskaper på bilden efter en wavelet-transformering</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="268"/>
        <source>Wavelet-based features</source>
        <translation>Wavelet-baserade egenskaper</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="275"/>
        <source>Settings</source>
        <translation>Inställningar</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="289"/>
        <source>Set the bin width</source>
        <translation>Ange binbredd</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="289"/>
        <source>Bin Width</source>
        <translation>Binbredd</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="295"/>
        <source>Use a symmetrical GLCM matrix</source>
        <translation>Använd en symmetrisk GLCM-matris</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="295"/>
        <source>Enforce Symmetrical GLCM</source>
        <translation>Tvinga fram symmetrisk GLCM</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="310"/>
        <source>Parameter File</source>
        <translation>Parameterfil</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="315"/>
        <source>Output</source>
        <translation>Utdata</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="324"/>
        <source>If checked, PyRadiomics outputs log messages from level DEBUG and higher (instead of INFO and higher)</source>
        <translation>Om alternativet är markerat skriver PyRadiomics ut loggmeddelanden på nivån DEBUG och högre (i stället för INFO och högre)</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="324"/>
        <source>Verbose Output</source>
        <translation>Utförlig utdata</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="337"/>
        <source>Select the table where features will be saved, resets feature values on each run.</source>
        <translation>Välj tabellen där egenskaperna sparas. Egenskapsvärdena återställs vid varje körning.</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="337"/>
        <source>Output table:</source>
        <translation>Utdatatabell:</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="386"/>
        <source>Working...</source>
        <translation>Arbetar...</translation>
    </message>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="472"/>
        <source>Apply</source>
        <translation>Tillämpa</translation>
    </message>
</context>
<context>
    <name>qSlicerAbstractCoreModule</name>
    <message>
        <location filename="SlicerRadiomics/SlicerRadiomics.py" line="30"/>
        <source>Informatics</source>
        <translation>Informatik</translation>
    </message>
</context>
</TS>
