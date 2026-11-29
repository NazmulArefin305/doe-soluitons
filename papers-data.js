/* Paper datasets used by papers.html and the "Open in upload solver" buttons. */
window.PAPERS={
"slm_yield": {
"file": "Fashanu et al. 2019 \u00b7 SLM 304L \u00b7 yield strength",
"csv": "Hatch_angle,Build_orientation,Replicate,Yield_strength_MPa,Flow_stress_35pct_MPa\n0,x,1,431,892\n0,x,2,436,900\n0,x,3,424,939\n0,y,1,481,869\n0,y,2,492,904\n0,y,3,471,854\n0,z,1,442,819\n0,z,2,415,851\n0,z,3,449,841\n67,x,1,504,990\n67,x,2,507,988\n67,x,3,513,985\n67,y,1,553,991\n67,y,2,528,1000\n67,y,3,504,998\n67,z,1,481,996\n67,z,2,479,979\n67,z,3,463,992\n105,x,1,522,998\n105,x,2,526,998\n105,x,3,489,983\n105,y,1,483,997\n105,y,2,544,987\n105,y,3,518,998\n105,z,1,483,1007\n105,z,2,497,1008\n105,z,3,492,996\n",
"stmt": "Completely randomized two-factor design: hatch angle (0, 67, 105 degrees) by build orientation (x, y, z), three replicate specimens per combination. Response: yield strength in MPa. Significance level 0.05.",
"roles": {
"Hatch_angle": "fac",
"Build_orientation": "fac",
"Replicate": "ign",
"Yield_strength_MPa": "resp",
"Flow_stress_35pct_MPa": "ign"
}
},
"slm_flow": {
"file": "Fashanu et al. 2019 \u00b7 SLM 304L \u00b7 flow stress at 35% plastic strain",
"csv": "Hatch_angle,Build_orientation,Replicate,Yield_strength_MPa,Flow_stress_35pct_MPa\n0,x,1,431,892\n0,x,2,436,900\n0,x,3,424,939\n0,y,1,481,869\n0,y,2,492,904\n0,y,3,471,854\n0,z,1,442,819\n0,z,2,415,851\n0,z,3,449,841\n67,x,1,504,990\n67,x,2,507,988\n67,x,3,513,985\n67,y,1,553,991\n67,y,2,528,1000\n67,y,3,504,998\n67,z,1,481,996\n67,z,2,479,979\n67,z,3,463,992\n105,x,1,522,998\n105,x,2,526,998\n105,x,3,489,983\n105,y,1,483,997\n105,y,2,544,987\n105,y,3,518,998\n105,z,1,483,1007\n105,z,2,497,1008\n105,z,3,492,996\n",
"stmt": "Completely randomized two-factor design: hatch angle (0, 67, 105 degrees) by build orientation (x, y, z), three replicate specimens per combination. Response: flow stress at 35% plastic strain in MPa. Significance level 0.05.",
"roles": {
"Hatch_angle": "fac",
"Build_orientation": "fac",
"Replicate": "ign",
"Yield_strength_MPa": "ign",
"Flow_stress_35pct_MPa": "resp"
}
},
"conc33": {
"file": "Ahmad & Alghamdi 2014 \u00b7 3^3 concrete mixtures \u00b7 compressive strength",
"csv": "Mix,Water_cement_ratio,Cement_content_kg_m3,Fine_total_aggregate_ratio,Compressive_strength_MPa\n1,0.38,350,0.35,39.7\n2,0.38,350,0.4,38.8\n3,0.38,350,0.45,39.1\n4,0.38,375,0.35,34.1\n5,0.38,375,0.4,38.2\n6,0.38,375,0.45,40.6\n7,0.38,400,0.35,34.2\n8,0.38,400,0.4,39.3\n9,0.38,400,0.45,39.8\n10,0.43,350,0.35,27.9\n11,0.43,350,0.4,37.4\n12,0.43,350,0.45,38.5\n13,0.43,375,0.35,31.9\n14,0.43,375,0.4,37.1\n15,0.43,375,0.45,33.9\n16,0.43,400,0.35,26.5\n17,0.43,400,0.4,30.7\n18,0.43,400,0.45,36.5\n19,0.48,350,0.35,30.0\n20,0.48,350,0.4,32.1\n21,0.48,350,0.45,30.5\n22,0.48,375,0.35,20.7\n23,0.48,375,0.4,27.5\n24,0.48,375,0.45,29.9\n25,0.48,400,0.35,25.4\n26,0.48,400,0.4,31.0\n27,0.48,400,0.45,25.3\n",
"stmt": "3^3 full factorial: water/cementitious ratio, cementitious materials content and fine/total aggregate ratio, three levels each. Each row is the average of three cylinders (27 mixtures). Response: 28-day compressive strength in MPa.",
"roles": {
"Mix": "ign",
"Water_cement_ratio": "fac",
"Cement_content_kg_m3": "fac",
"Fine_total_aggregate_ratio": "fac",
"Compressive_strength_MPa": "resp"
}
},
"conc24_y1": {
"file": "Simsek et al. 2013 \u00b7 2^4 concrete \u00b7 slump flow (Y1)",
"csv": "X1,X2,X3,X4,Y1_slump_flow_mm,Y2_compressive_strength_N_mm2\n0.48,0.28,1.00,60.00,90,54.3\n0.48,0.28,1.00,60.00,100,54.1\n0.52,0.28,1.00,60.00,170,52.2\n0.52,0.28,1.00,60.00,160,52.0\n0.48,0.32,1.00,60.00,70,54.0\n0.48,0.32,1.00,60.00,80,53.8\n0.52,0.32,1.00,60.00,150,53.2\n0.52,0.32,1.00,60.00,150,53.0\n0.48,0.28,1.20,60.00,110,53.0\n0.48,0.28,1.20,60.00,110,53.0\n0.52,0.28,1.20,60.00,200,51.0\n0.52,0.28,1.20,60.00,180,51.3\n0.48,0.32,1.20,60.00,100,51.7\n0.48,0.32,1.20,60.00,100,51.4\n0.52,0.32,1.20,60.00,180,51.1\n0.52,0.32,1.20,60.00,170,51.5\n0.48,0.28,1.00,80.00,100,54.5\n0.48,0.28,1.00,80.00,110,54.3\n0.52,0.28,1.00,80.00,190,52.5\n0.52,0.28,1.00,80.00,190,52.5\n0.48,0.32,1.00,80.00,80,54.3\n0.48,0.32,1.00,80.00,90,54.6\n0.52,0.32,1.00,80.00,170,53.8\n0.52,0.32,1.00,80.00,170,53.8\n0.48,0.28,1.20,80.00,130,53.4\n0.48,0.28,1.20,80.00,130,53.2\n0.52,0.28,1.20,80.00,240,51.4\n0.52,0.28,1.20,80.00,220,51.2\n0.48,0.32,1.20,80.00,120,52.0\n0.48,0.32,1.20,80.00,120,52.1\n0.52,0.32,1.20,80.00,230,51.5\n0.52,0.32,1.20,80.00,210,51.1\n",
"stmt": "2^4 full factorial with two replicates: water/binder ratio X1, coarse aggregate ratio X2, superplasticizer X3 and fly ash X4. Response: slump flow Y1 in mm.",
"roles": {
"X1": "fac",
"X2": "fac",
"X3": "fac",
"X4": "fac",
"Y1_slump_flow_mm": "resp",
"Y2_compressive_strength_N_mm2": "ign"
}
},
"conc24_y2": {
"file": "Simsek et al. 2013 \u00b7 2^4 concrete \u00b7 compressive strength (Y2)",
"csv": "X1,X2,X3,X4,Y1_slump_flow_mm,Y2_compressive_strength_N_mm2\n0.48,0.28,1.00,60.00,90,54.3\n0.48,0.28,1.00,60.00,100,54.1\n0.52,0.28,1.00,60.00,170,52.2\n0.52,0.28,1.00,60.00,160,52.0\n0.48,0.32,1.00,60.00,70,54.0\n0.48,0.32,1.00,60.00,80,53.8\n0.52,0.32,1.00,60.00,150,53.2\n0.52,0.32,1.00,60.00,150,53.0\n0.48,0.28,1.20,60.00,110,53.0\n0.48,0.28,1.20,60.00,110,53.0\n0.52,0.28,1.20,60.00,200,51.0\n0.52,0.28,1.20,60.00,180,51.3\n0.48,0.32,1.20,60.00,100,51.7\n0.48,0.32,1.20,60.00,100,51.4\n0.52,0.32,1.20,60.00,180,51.1\n0.52,0.32,1.20,60.00,170,51.5\n0.48,0.28,1.00,80.00,100,54.5\n0.48,0.28,1.00,80.00,110,54.3\n0.52,0.28,1.00,80.00,190,52.5\n0.52,0.28,1.00,80.00,190,52.5\n0.48,0.32,1.00,80.00,80,54.3\n0.48,0.32,1.00,80.00,90,54.6\n0.52,0.32,1.00,80.00,170,53.8\n0.52,0.32,1.00,80.00,170,53.8\n0.48,0.28,1.20,80.00,130,53.4\n0.48,0.28,1.20,80.00,130,53.2\n0.52,0.28,1.20,80.00,240,51.4\n0.52,0.28,1.20,80.00,220,51.2\n0.48,0.32,1.20,80.00,120,52.0\n0.48,0.32,1.20,80.00,120,52.1\n0.52,0.32,1.20,80.00,230,51.5\n0.52,0.32,1.20,80.00,210,51.1\n",
"stmt": "2^4 full factorial with two replicates: water/binder ratio X1, coarse aggregate ratio X2, superplasticizer X3 and fly ash X4. Response: 28-day compressive strength Y2 in N/mm2.",
"roles": {
"X1": "fac",
"X2": "fac",
"X3": "fac",
"X4": "fac",
"Y1_slump_flow_mm": "ign",
"Y2_compressive_strength_N_mm2": "resp"
}
},
"rice": {
"file": "Rice irrigation split-plot (PLOS ONE 2020) \u00b7 grain yield",
"csv": "Year,Replicate,Whole_plot_ID,Irrigation,Variety,Grain_yield_g_m2\n2017,1,2017_R1_CK,CK,LYPJ,912.95\n2017,2,2017_R2_CK,CK,LYPJ,928.34\n2017,3,2017_R3_CK,CK,LYPJ,921.53\n2017,1,2017_R1_SW,SW,LYPJ,1036.82\n2017,2,2017_R2_SW,SW,LYPJ,1040.36\n2017,3,2017_R3_SW,SW,LYPJ,1042.37\n2017,1,2017_R1_MS,MS,LYPJ,832.52\n2017,2,2017_R2_MS,MS,LYPJ,829.71\n2017,3,2017_R3_MS,MS,LYPJ,827.74\n2017,1,2017_R1_SS,SS,LYPJ,652.76\n2017,2,2017_R2_SS,SS,LYPJ,633.65\n2017,3,2017_R3_SS,SS,LYPJ,648.92\n2017,1,2017_R1_CK,CK,YLY900,1180.5\n2017,2,2017_R2_CK,CK,YLY900,1193.7\n2017,3,2017_R3_CK,CK,YLY900,1174.98\n2017,1,2017_R1_SW,SW,YLY900,1265.8\n2017,2,2017_R2_SW,SW,YLY900,1286.4\n2017,3,2017_R3_SW,SW,YLY900,1282.61\n2017,1,2017_R1_MS,MS,YLY900,995.24\n2017,2,2017_R2_MS,MS,YLY900,1006.2\n2017,3,2017_R3_MS,MS,YLY900,989.8\n2017,1,2017_R1_SS,SS,YLY900,735.8\n2017,2,2017_R2_SS,SS,YLY900,759.05\n2017,3,2017_R3_SS,SS,YLY900,745.7\n2018,1,2018_R1_CK,CK,LYPJ,869.53\n2018,2,2018_R2_CK,CK,LYPJ,878.62\n2018,3,2018_R3_CK,CK,LYPJ,875.47\n2018,1,2018_R1_SW,SW,LYPJ,970.37\n2018,2,2018_R2_SW,SW,LYPJ,981.25\n2018,3,2018_R3_SW,SW,LYPJ,976.53\n2018,1,2018_R1_MS,MS,LYPJ,789.65\n2018,2,2018_R2_MS,MS,LYPJ,791.81\n2018,3,2018_R3_MS,MS,LYPJ,804.29\n2018,1,2018_R1_SS,SS,LYPJ,628.63\n2018,2,2018_R2_SS,SS,LYPJ,638.42\n2018,3,2018_R3_SS,SS,LYPJ,634.05\n2018,1,2018_R1_CK,CK,YLY900,1108.6\n2018,2,2018_R2_CK,CK,YLY900,1126.4\n2018,3,2018_R3_CK,CK,YLY900,1101.27\n2018,1,2018_R1_SW,SW,YLY900,1208.2\n2018,2,2018_R2_SW,SW,YLY900,1225.08\n2018,3,2018_R3_SW,SW,YLY900,1224.5\n2018,1,2018_R1_MS,MS,YLY900,955.21\n2018,2,2018_R2_MS,MS,YLY900,976.4\n2018,3,2018_R3_MS,MS,YLY900,970.8\n2018,1,2018_R1_SS,SS,YLY900,741.59\n2018,2,2018_R2_SS,SS,YLY900,739.6\n2018,3,2018_R3_SS,SS,YLY900,746.1\n",
"stmt": "Split-plot field experiment in 2017 and 2018. Four irrigation treatments (CK, SW, MS, SS) were assigned to main plots with three replicates; each main plot was divided into two subplots for the varieties LYPJ and YLY900. Response: grain yield in g/m2.",
"roles": {}
},
"crd_Shoot_height_after_stress_cm": {
"file": "Islam et al. 2022 \u00b7 mungbean CRD \u00b7 Shoot height after stress (cm) (reconstructed from means and SE)",
"csv": "Treatment,Shoot_height_after_stress_cm,Shoot_height_after_recovery_cm,Shoot_DW_after_stress_g,Shoot_DW_after_recovery_g,Root_DW_after_stress_g,Root_DW_after_recovery_g,Stem_girth_after_stress_mm,Stem_girth_after_recovery_mm,Pod_length_cm,Pods_per_plant,Thousand_seed_weight_g,Seed_yield_g_per_plant\nControl,15.4495,29.5384,2.1309,8.6575,0.3235,1.7373,4.0996,6.9470,8.0185,30.0023,49.1015,15.0990\nControl,16.4565,31.9861,2.2703,9.3392,0.3545,1.8458,4.5799,7.0090,8.3128,32.0008,50.4338,16.0130\nControl,17.4635,34.4339,2.4097,10.0208,0.3855,1.9542,5.0601,7.0710,8.6072,33.9992,51.7662,16.9270\nControl,18.4705,36.8816,2.5491,10.7025,0.4165,2.0627,5.5404,7.1330,8.9015,35.9977,53.0985,17.8410\nWL,10.3140,19.3986,1.2609,5.0250,0.1968,0.9876,2.7047,4.1426,6.9085,20.0472,41.7235,8.8129\nWL,10.9647,20.7929,1.4003,5.2883,0.2123,1.1425,2.9216,4.5609,7.2028,20.6824,43.3812,9.2776\nWL,11.6153,22.1871,1.5397,5.5517,0.2277,1.2975,3.1384,4.9791,7.4972,21.3176,45.0388,9.7424\nWL,12.2660,23.5814,1.6791,5.8150,0.2432,1.4524,3.3553,5.3974,7.7915,21.9528,46.6965,10.2071\nCK_WL,14.2211,27.5922,1.8906,6.7358,0.2668,1.5106,3.9341,5.9452,7.7976,22.5840,41.7520,10.4528\nCK_WL,14.9337,28.4907,1.9835,7.1386,0.2823,1.6035,4.0580,6.2551,7.9525,24.8613,45.3307,11.4443\nCK_WL,15.6463,29.3893,2.0765,7.5414,0.2977,1.6965,4.1820,6.5649,8.1075,27.1387,48.9093,12.4357\nCK_WL,16.3589,30.2878,2.1694,7.9442,0.3132,1.7894,4.3059,6.8748,8.2624,29.4160,52.4880,13.4272\nGA3_WL,13.4031,25.5046,1.8003,6.0829,0.2468,1.2311,3.6811,5.5017,7.7109,24.0472,41.8613,10.7231\nGA3_WL,13.9144,26.2482,1.8468,6.5476,0.2623,1.4170,3.8670,5.7806,7.8503,24.6824,44.7738,11.2344\nGA3_WL,14.4256,26.9918,1.8932,7.0124,0.2777,1.6030,4.0530,6.0594,7.9897,25.3176,47.6862,11.7456\nGA3_WL,14.9369,27.7354,1.9397,7.4771,0.2932,1.7889,4.2389,6.3383,8.1291,25.9528,50.5987,12.2569\n",
"stmt": "Completely randomized design: four treatments (Control; WL = waterlogged, water-sprayed; CK_WL = waterlogged, cytokinin-sprayed; GA3_WL = waterlogged, gibberellic acid-sprayed), four pots per treatment. Response: Shoot height after stress (cm). The data are rebuilt from the published means and standard errors, so ANOVA and LSD equal the paper, but residual checks are not meaningful.",
"roles": {
"Treatment": "fac",
"Shoot_height_after_stress_cm": "resp",
"Shoot_height_after_recovery_cm": "ign",
"Shoot_DW_after_stress_g": "ign",
"Shoot_DW_after_recovery_g": "ign",
"Root_DW_after_stress_g": "ign",
"Root_DW_after_recovery_g": "ign",
"Stem_girth_after_stress_mm": "ign",
"Stem_girth_after_recovery_mm": "ign",
"Pod_length_cm": "ign",
"Pods_per_plant": "ign",
"Thousand_seed_weight_g": "ign",
"Seed_yield_g_per_plant": "ign"
}
},
"crd_Shoot_height_after_recovery_cm": {
"file": "Islam et al. 2022 \u00b7 mungbean CRD \u00b7 Shoot height after recovery (cm) (reconstructed from means and SE)",
"csv": "Treatment,Shoot_height_after_stress_cm,Shoot_height_after_recovery_cm,Shoot_DW_after_stress_g,Shoot_DW_after_recovery_g,Root_DW_after_stress_g,Root_DW_after_recovery_g,Stem_girth_after_stress_mm,Stem_girth_after_recovery_mm,Pod_length_cm,Pods_per_plant,Thousand_seed_weight_g,Seed_yield_g_per_plant\nControl,15.4495,29.5384,2.1309,8.6575,0.3235,1.7373,4.0996,6.9470,8.0185,30.0023,49.1015,15.0990\nControl,16.4565,31.9861,2.2703,9.3392,0.3545,1.8458,4.5799,7.0090,8.3128,32.0008,50.4338,16.0130\nControl,17.4635,34.4339,2.4097,10.0208,0.3855,1.9542,5.0601,7.0710,8.6072,33.9992,51.7662,16.9270\nControl,18.4705,36.8816,2.5491,10.7025,0.4165,2.0627,5.5404,7.1330,8.9015,35.9977,53.0985,17.8410\nWL,10.3140,19.3986,1.2609,5.0250,0.1968,0.9876,2.7047,4.1426,6.9085,20.0472,41.7235,8.8129\nWL,10.9647,20.7929,1.4003,5.2883,0.2123,1.1425,2.9216,4.5609,7.2028,20.6824,43.3812,9.2776\nWL,11.6153,22.1871,1.5397,5.5517,0.2277,1.2975,3.1384,4.9791,7.4972,21.3176,45.0388,9.7424\nWL,12.2660,23.5814,1.6791,5.8150,0.2432,1.4524,3.3553,5.3974,7.7915,21.9528,46.6965,10.2071\nCK_WL,14.2211,27.5922,1.8906,6.7358,0.2668,1.5106,3.9341,5.9452,7.7976,22.5840,41.7520,10.4528\nCK_WL,14.9337,28.4907,1.9835,7.1386,0.2823,1.6035,4.0580,6.2551,7.9525,24.8613,45.3307,11.4443\nCK_WL,15.6463,29.3893,2.0765,7.5414,0.2977,1.6965,4.1820,6.5649,8.1075,27.1387,48.9093,12.4357\nCK_WL,16.3589,30.2878,2.1694,7.9442,0.3132,1.7894,4.3059,6.8748,8.2624,29.4160,52.4880,13.4272\nGA3_WL,13.4031,25.5046,1.8003,6.0829,0.2468,1.2311,3.6811,5.5017,7.7109,24.0472,41.8613,10.7231\nGA3_WL,13.9144,26.2482,1.8468,6.5476,0.2623,1.4170,3.8670,5.7806,7.8503,24.6824,44.7738,11.2344\nGA3_WL,14.4256,26.9918,1.8932,7.0124,0.2777,1.6030,4.0530,6.0594,7.9897,25.3176,47.6862,11.7456\nGA3_WL,14.9369,27.7354,1.9397,7.4771,0.2932,1.7889,4.2389,6.3383,8.1291,25.9528,50.5987,12.2569\n",
"stmt": "Completely randomized design: four treatments (Control; WL = waterlogged, water-sprayed; CK_WL = waterlogged, cytokinin-sprayed; GA3_WL = waterlogged, gibberellic acid-sprayed), four pots per treatment. Response: Shoot height after recovery (cm). The data are rebuilt from the published means and standard errors, so ANOVA and LSD equal the paper, but residual checks are not meaningful.",
"roles": {
"Treatment": "fac",
"Shoot_height_after_stress_cm": "ign",
"Shoot_height_after_recovery_cm": "resp",
"Shoot_DW_after_stress_g": "ign",
"Shoot_DW_after_recovery_g": "ign",
"Root_DW_after_stress_g": "ign",
"Root_DW_after_recovery_g": "ign",
"Stem_girth_after_stress_mm": "ign",
"Stem_girth_after_recovery_mm": "ign",
"Pod_length_cm": "ign",
"Pods_per_plant": "ign",
"Thousand_seed_weight_g": "ign",
"Seed_yield_g_per_plant": "ign"
}
},
"crd_Shoot_DW_after_stress_g": {
"file": "Islam et al. 2022 \u00b7 mungbean CRD \u00b7 Shoot dry weight after stress (g) (reconstructed from means and SE)",
"csv": "Treatment,Shoot_height_after_stress_cm,Shoot_height_after_recovery_cm,Shoot_DW_after_stress_g,Shoot_DW_after_recovery_g,Root_DW_after_stress_g,Root_DW_after_recovery_g,Stem_girth_after_stress_mm,Stem_girth_after_recovery_mm,Pod_length_cm,Pods_per_plant,Thousand_seed_weight_g,Seed_yield_g_per_plant\nControl,15.4495,29.5384,2.1309,8.6575,0.3235,1.7373,4.0996,6.9470,8.0185,30.0023,49.1015,15.0990\nControl,16.4565,31.9861,2.2703,9.3392,0.3545,1.8458,4.5799,7.0090,8.3128,32.0008,50.4338,16.0130\nControl,17.4635,34.4339,2.4097,10.0208,0.3855,1.9542,5.0601,7.0710,8.6072,33.9992,51.7662,16.9270\nControl,18.4705,36.8816,2.5491,10.7025,0.4165,2.0627,5.5404,7.1330,8.9015,35.9977,53.0985,17.8410\nWL,10.3140,19.3986,1.2609,5.0250,0.1968,0.9876,2.7047,4.1426,6.9085,20.0472,41.7235,8.8129\nWL,10.9647,20.7929,1.4003,5.2883,0.2123,1.1425,2.9216,4.5609,7.2028,20.6824,43.3812,9.2776\nWL,11.6153,22.1871,1.5397,5.5517,0.2277,1.2975,3.1384,4.9791,7.4972,21.3176,45.0388,9.7424\nWL,12.2660,23.5814,1.6791,5.8150,0.2432,1.4524,3.3553,5.3974,7.7915,21.9528,46.6965,10.2071\nCK_WL,14.2211,27.5922,1.8906,6.7358,0.2668,1.5106,3.9341,5.9452,7.7976,22.5840,41.7520,10.4528\nCK_WL,14.9337,28.4907,1.9835,7.1386,0.2823,1.6035,4.0580,6.2551,7.9525,24.8613,45.3307,11.4443\nCK_WL,15.6463,29.3893,2.0765,7.5414,0.2977,1.6965,4.1820,6.5649,8.1075,27.1387,48.9093,12.4357\nCK_WL,16.3589,30.2878,2.1694,7.9442,0.3132,1.7894,4.3059,6.8748,8.2624,29.4160,52.4880,13.4272\nGA3_WL,13.4031,25.5046,1.8003,6.0829,0.2468,1.2311,3.6811,5.5017,7.7109,24.0472,41.8613,10.7231\nGA3_WL,13.9144,26.2482,1.8468,6.5476,0.2623,1.4170,3.8670,5.7806,7.8503,24.6824,44.7738,11.2344\nGA3_WL,14.4256,26.9918,1.8932,7.0124,0.2777,1.6030,4.0530,6.0594,7.9897,25.3176,47.6862,11.7456\nGA3_WL,14.9369,27.7354,1.9397,7.4771,0.2932,1.7889,4.2389,6.3383,8.1291,25.9528,50.5987,12.2569\n",
"stmt": "Completely randomized design: four treatments (Control; WL = waterlogged, water-sprayed; CK_WL = waterlogged, cytokinin-sprayed; GA3_WL = waterlogged, gibberellic acid-sprayed), four pots per treatment. Response: Shoot dry weight after stress (g). The data are rebuilt from the published means and standard errors, so ANOVA and LSD equal the paper, but residual checks are not meaningful.",
"roles": {
"Treatment": "fac",
"Shoot_height_after_stress_cm": "ign",
"Shoot_height_after_recovery_cm": "ign",
"Shoot_DW_after_stress_g": "resp",
"Shoot_DW_after_recovery_g": "ign",
"Root_DW_after_stress_g": "ign",
"Root_DW_after_recovery_g": "ign",
"Stem_girth_after_stress_mm": "ign",
"Stem_girth_after_recovery_mm": "ign",
"Pod_length_cm": "ign",
"Pods_per_plant": "ign",
"Thousand_seed_weight_g": "ign",
"Seed_yield_g_per_plant": "ign"
}
},
"crd_Shoot_DW_after_recovery_g": {
"file": "Islam et al. 2022 \u00b7 mungbean CRD \u00b7 Shoot dry weight after recovery (g) (reconstructed from means and SE)",
"csv": "Treatment,Shoot_height_after_stress_cm,Shoot_height_after_recovery_cm,Shoot_DW_after_stress_g,Shoot_DW_after_recovery_g,Root_DW_after_stress_g,Root_DW_after_recovery_g,Stem_girth_after_stress_mm,Stem_girth_after_recovery_mm,Pod_length_cm,Pods_per_plant,Thousand_seed_weight_g,Seed_yield_g_per_plant\nControl,15.4495,29.5384,2.1309,8.6575,0.3235,1.7373,4.0996,6.9470,8.0185,30.0023,49.1015,15.0990\nControl,16.4565,31.9861,2.2703,9.3392,0.3545,1.8458,4.5799,7.0090,8.3128,32.0008,50.4338,16.0130\nControl,17.4635,34.4339,2.4097,10.0208,0.3855,1.9542,5.0601,7.0710,8.6072,33.9992,51.7662,16.9270\nControl,18.4705,36.8816,2.5491,10.7025,0.4165,2.0627,5.5404,7.1330,8.9015,35.9977,53.0985,17.8410\nWL,10.3140,19.3986,1.2609,5.0250,0.1968,0.9876,2.7047,4.1426,6.9085,20.0472,41.7235,8.8129\nWL,10.9647,20.7929,1.4003,5.2883,0.2123,1.1425,2.9216,4.5609,7.2028,20.6824,43.3812,9.2776\nWL,11.6153,22.1871,1.5397,5.5517,0.2277,1.2975,3.1384,4.9791,7.4972,21.3176,45.0388,9.7424\nWL,12.2660,23.5814,1.6791,5.8150,0.2432,1.4524,3.3553,5.3974,7.7915,21.9528,46.6965,10.2071\nCK_WL,14.2211,27.5922,1.8906,6.7358,0.2668,1.5106,3.9341,5.9452,7.7976,22.5840,41.7520,10.4528\nCK_WL,14.9337,28.4907,1.9835,7.1386,0.2823,1.6035,4.0580,6.2551,7.9525,24.8613,45.3307,11.4443\nCK_WL,15.6463,29.3893,2.0765,7.5414,0.2977,1.6965,4.1820,6.5649,8.1075,27.1387,48.9093,12.4357\nCK_WL,16.3589,30.2878,2.1694,7.9442,0.3132,1.7894,4.3059,6.8748,8.2624,29.4160,52.4880,13.4272\nGA3_WL,13.4031,25.5046,1.8003,6.0829,0.2468,1.2311,3.6811,5.5017,7.7109,24.0472,41.8613,10.7231\nGA3_WL,13.9144,26.2482,1.8468,6.5476,0.2623,1.4170,3.8670,5.7806,7.8503,24.6824,44.7738,11.2344\nGA3_WL,14.4256,26.9918,1.8932,7.0124,0.2777,1.6030,4.0530,6.0594,7.9897,25.3176,47.6862,11.7456\nGA3_WL,14.9369,27.7354,1.9397,7.4771,0.2932,1.7889,4.2389,6.3383,8.1291,25.9528,50.5987,12.2569\n",
"stmt": "Completely randomized design: four treatments (Control; WL = waterlogged, water-sprayed; CK_WL = waterlogged, cytokinin-sprayed; GA3_WL = waterlogged, gibberellic acid-sprayed), four pots per treatment. Response: Shoot dry weight after recovery (g). The data are rebuilt from the published means and standard errors, so ANOVA and LSD equal the paper, but residual checks are not meaningful.",
"roles": {
"Treatment": "fac",
"Shoot_height_after_stress_cm": "ign",
"Shoot_height_after_recovery_cm": "ign",
"Shoot_DW_after_stress_g": "ign",
"Shoot_DW_after_recovery_g": "resp",
"Root_DW_after_stress_g": "ign",
"Root_DW_after_recovery_g": "ign",
"Stem_girth_after_stress_mm": "ign",
"Stem_girth_after_recovery_mm": "ign",
"Pod_length_cm": "ign",
"Pods_per_plant": "ign",
"Thousand_seed_weight_g": "ign",
"Seed_yield_g_per_plant": "ign"
}
},
"crd_Root_DW_after_stress_g": {
"file": "Islam et al. 2022 \u00b7 mungbean CRD \u00b7 Root dry weight after stress (g) (reconstructed from means and SE)",
"csv": "Treatment,Shoot_height_after_stress_cm,Shoot_height_after_recovery_cm,Shoot_DW_after_stress_g,Shoot_DW_after_recovery_g,Root_DW_after_stress_g,Root_DW_after_recovery_g,Stem_girth_after_stress_mm,Stem_girth_after_recovery_mm,Pod_length_cm,Pods_per_plant,Thousand_seed_weight_g,Seed_yield_g_per_plant\nControl,15.4495,29.5384,2.1309,8.6575,0.3235,1.7373,4.0996,6.9470,8.0185,30.0023,49.1015,15.0990\nControl,16.4565,31.9861,2.2703,9.3392,0.3545,1.8458,4.5799,7.0090,8.3128,32.0008,50.4338,16.0130\nControl,17.4635,34.4339,2.4097,10.0208,0.3855,1.9542,5.0601,7.0710,8.6072,33.9992,51.7662,16.9270\nControl,18.4705,36.8816,2.5491,10.7025,0.4165,2.0627,5.5404,7.1330,8.9015,35.9977,53.0985,17.8410\nWL,10.3140,19.3986,1.2609,5.0250,0.1968,0.9876,2.7047,4.1426,6.9085,20.0472,41.7235,8.8129\nWL,10.9647,20.7929,1.4003,5.2883,0.2123,1.1425,2.9216,4.5609,7.2028,20.6824,43.3812,9.2776\nWL,11.6153,22.1871,1.5397,5.5517,0.2277,1.2975,3.1384,4.9791,7.4972,21.3176,45.0388,9.7424\nWL,12.2660,23.5814,1.6791,5.8150,0.2432,1.4524,3.3553,5.3974,7.7915,21.9528,46.6965,10.2071\nCK_WL,14.2211,27.5922,1.8906,6.7358,0.2668,1.5106,3.9341,5.9452,7.7976,22.5840,41.7520,10.4528\nCK_WL,14.9337,28.4907,1.9835,7.1386,0.2823,1.6035,4.0580,6.2551,7.9525,24.8613,45.3307,11.4443\nCK_WL,15.6463,29.3893,2.0765,7.5414,0.2977,1.6965,4.1820,6.5649,8.1075,27.1387,48.9093,12.4357\nCK_WL,16.3589,30.2878,2.1694,7.9442,0.3132,1.7894,4.3059,6.8748,8.2624,29.4160,52.4880,13.4272\nGA3_WL,13.4031,25.5046,1.8003,6.0829,0.2468,1.2311,3.6811,5.5017,7.7109,24.0472,41.8613,10.7231\nGA3_WL,13.9144,26.2482,1.8468,6.5476,0.2623,1.4170,3.8670,5.7806,7.8503,24.6824,44.7738,11.2344\nGA3_WL,14.4256,26.9918,1.8932,7.0124,0.2777,1.6030,4.0530,6.0594,7.9897,25.3176,47.6862,11.7456\nGA3_WL,14.9369,27.7354,1.9397,7.4771,0.2932,1.7889,4.2389,6.3383,8.1291,25.9528,50.5987,12.2569\n",
"stmt": "Completely randomized design: four treatments (Control; WL = waterlogged, water-sprayed; CK_WL = waterlogged, cytokinin-sprayed; GA3_WL = waterlogged, gibberellic acid-sprayed), four pots per treatment. Response: Root dry weight after stress (g). The data are rebuilt from the published means and standard errors, so ANOVA and LSD equal the paper, but residual checks are not meaningful.",
"roles": {
"Treatment": "fac",
"Shoot_height_after_stress_cm": "ign",
"Shoot_height_after_recovery_cm": "ign",
"Shoot_DW_after_stress_g": "ign",
"Shoot_DW_after_recovery_g": "ign",
"Root_DW_after_stress_g": "resp",
"Root_DW_after_recovery_g": "ign",
"Stem_girth_after_stress_mm": "ign",
"Stem_girth_after_recovery_mm": "ign",
"Pod_length_cm": "ign",
"Pods_per_plant": "ign",
"Thousand_seed_weight_g": "ign",
"Seed_yield_g_per_plant": "ign"
}
},
"crd_Root_DW_after_recovery_g": {
"file": "Islam et al. 2022 \u00b7 mungbean CRD \u00b7 Root dry weight after recovery (g) (reconstructed from means and SE)",
"csv": "Treatment,Shoot_height_after_stress_cm,Shoot_height_after_recovery_cm,Shoot_DW_after_stress_g,Shoot_DW_after_recovery_g,Root_DW_after_stress_g,Root_DW_after_recovery_g,Stem_girth_after_stress_mm,Stem_girth_after_recovery_mm,Pod_length_cm,Pods_per_plant,Thousand_seed_weight_g,Seed_yield_g_per_plant\nControl,15.4495,29.5384,2.1309,8.6575,0.3235,1.7373,4.0996,6.9470,8.0185,30.0023,49.1015,15.0990\nControl,16.4565,31.9861,2.2703,9.3392,0.3545,1.8458,4.5799,7.0090,8.3128,32.0008,50.4338,16.0130\nControl,17.4635,34.4339,2.4097,10.0208,0.3855,1.9542,5.0601,7.0710,8.6072,33.9992,51.7662,16.9270\nControl,18.4705,36.8816,2.5491,10.7025,0.4165,2.0627,5.5404,7.1330,8.9015,35.9977,53.0985,17.8410\nWL,10.3140,19.3986,1.2609,5.0250,0.1968,0.9876,2.7047,4.1426,6.9085,20.0472,41.7235,8.8129\nWL,10.9647,20.7929,1.4003,5.2883,0.2123,1.1425,2.9216,4.5609,7.2028,20.6824,43.3812,9.2776\nWL,11.6153,22.1871,1.5397,5.5517,0.2277,1.2975,3.1384,4.9791,7.4972,21.3176,45.0388,9.7424\nWL,12.2660,23.5814,1.6791,5.8150,0.2432,1.4524,3.3553,5.3974,7.7915,21.9528,46.6965,10.2071\nCK_WL,14.2211,27.5922,1.8906,6.7358,0.2668,1.5106,3.9341,5.9452,7.7976,22.5840,41.7520,10.4528\nCK_WL,14.9337,28.4907,1.9835,7.1386,0.2823,1.6035,4.0580,6.2551,7.9525,24.8613,45.3307,11.4443\nCK_WL,15.6463,29.3893,2.0765,7.5414,0.2977,1.6965,4.1820,6.5649,8.1075,27.1387,48.9093,12.4357\nCK_WL,16.3589,30.2878,2.1694,7.9442,0.3132,1.7894,4.3059,6.8748,8.2624,29.4160,52.4880,13.4272\nGA3_WL,13.4031,25.5046,1.8003,6.0829,0.2468,1.2311,3.6811,5.5017,7.7109,24.0472,41.8613,10.7231\nGA3_WL,13.9144,26.2482,1.8468,6.5476,0.2623,1.4170,3.8670,5.7806,7.8503,24.6824,44.7738,11.2344\nGA3_WL,14.4256,26.9918,1.8932,7.0124,0.2777,1.6030,4.0530,6.0594,7.9897,25.3176,47.6862,11.7456\nGA3_WL,14.9369,27.7354,1.9397,7.4771,0.2932,1.7889,4.2389,6.3383,8.1291,25.9528,50.5987,12.2569\n",
"stmt": "Completely randomized design: four treatments (Control; WL = waterlogged, water-sprayed; CK_WL = waterlogged, cytokinin-sprayed; GA3_WL = waterlogged, gibberellic acid-sprayed), four pots per treatment. Response: Root dry weight after recovery (g). The data are rebuilt from the published means and standard errors, so ANOVA and LSD equal the paper, but residual checks are not meaningful.",
"roles": {
"Treatment": "fac",
"Shoot_height_after_stress_cm": "ign",
"Shoot_height_after_recovery_cm": "ign",
"Shoot_DW_after_stress_g": "ign",
"Shoot_DW_after_recovery_g": "ign",
"Root_DW_after_stress_g": "ign",
"Root_DW_after_recovery_g": "resp",
"Stem_girth_after_stress_mm": "ign",
"Stem_girth_after_recovery_mm": "ign",
"Pod_length_cm": "ign",
"Pods_per_plant": "ign",
"Thousand_seed_weight_g": "ign",
"Seed_yield_g_per_plant": "ign"
}
},
"crd_Stem_girth_after_stress_mm": {
"file": "Islam et al. 2022 \u00b7 mungbean CRD \u00b7 Stem girth after stress (mm) (reconstructed from means and SE)",
"csv": "Treatment,Shoot_height_after_stress_cm,Shoot_height_after_recovery_cm,Shoot_DW_after_stress_g,Shoot_DW_after_recovery_g,Root_DW_after_stress_g,Root_DW_after_recovery_g,Stem_girth_after_stress_mm,Stem_girth_after_recovery_mm,Pod_length_cm,Pods_per_plant,Thousand_seed_weight_g,Seed_yield_g_per_plant\nControl,15.4495,29.5384,2.1309,8.6575,0.3235,1.7373,4.0996,6.9470,8.0185,30.0023,49.1015,15.0990\nControl,16.4565,31.9861,2.2703,9.3392,0.3545,1.8458,4.5799,7.0090,8.3128,32.0008,50.4338,16.0130\nControl,17.4635,34.4339,2.4097,10.0208,0.3855,1.9542,5.0601,7.0710,8.6072,33.9992,51.7662,16.9270\nControl,18.4705,36.8816,2.5491,10.7025,0.4165,2.0627,5.5404,7.1330,8.9015,35.9977,53.0985,17.8410\nWL,10.3140,19.3986,1.2609,5.0250,0.1968,0.9876,2.7047,4.1426,6.9085,20.0472,41.7235,8.8129\nWL,10.9647,20.7929,1.4003,5.2883,0.2123,1.1425,2.9216,4.5609,7.2028,20.6824,43.3812,9.2776\nWL,11.6153,22.1871,1.5397,5.5517,0.2277,1.2975,3.1384,4.9791,7.4972,21.3176,45.0388,9.7424\nWL,12.2660,23.5814,1.6791,5.8150,0.2432,1.4524,3.3553,5.3974,7.7915,21.9528,46.6965,10.2071\nCK_WL,14.2211,27.5922,1.8906,6.7358,0.2668,1.5106,3.9341,5.9452,7.7976,22.5840,41.7520,10.4528\nCK_WL,14.9337,28.4907,1.9835,7.1386,0.2823,1.6035,4.0580,6.2551,7.9525,24.8613,45.3307,11.4443\nCK_WL,15.6463,29.3893,2.0765,7.5414,0.2977,1.6965,4.1820,6.5649,8.1075,27.1387,48.9093,12.4357\nCK_WL,16.3589,30.2878,2.1694,7.9442,0.3132,1.7894,4.3059,6.8748,8.2624,29.4160,52.4880,13.4272\nGA3_WL,13.4031,25.5046,1.8003,6.0829,0.2468,1.2311,3.6811,5.5017,7.7109,24.0472,41.8613,10.7231\nGA3_WL,13.9144,26.2482,1.8468,6.5476,0.2623,1.4170,3.8670,5.7806,7.8503,24.6824,44.7738,11.2344\nGA3_WL,14.4256,26.9918,1.8932,7.0124,0.2777,1.6030,4.0530,6.0594,7.9897,25.3176,47.6862,11.7456\nGA3_WL,14.9369,27.7354,1.9397,7.4771,0.2932,1.7889,4.2389,6.3383,8.1291,25.9528,50.5987,12.2569\n",
"stmt": "Completely randomized design: four treatments (Control; WL = waterlogged, water-sprayed; CK_WL = waterlogged, cytokinin-sprayed; GA3_WL = waterlogged, gibberellic acid-sprayed), four pots per treatment. Response: Stem girth after stress (mm). The data are rebuilt from the published means and standard errors, so ANOVA and LSD equal the paper, but residual checks are not meaningful.",
"roles": {
"Treatment": "fac",
"Shoot_height_after_stress_cm": "ign",
"Shoot_height_after_recovery_cm": "ign",
"Shoot_DW_after_stress_g": "ign",
"Shoot_DW_after_recovery_g": "ign",
"Root_DW_after_stress_g": "ign",
"Root_DW_after_recovery_g": "ign",
"Stem_girth_after_stress_mm": "resp",
"Stem_girth_after_recovery_mm": "ign",
"Pod_length_cm": "ign",
"Pods_per_plant": "ign",
"Thousand_seed_weight_g": "ign",
"Seed_yield_g_per_plant": "ign"
}
},
"crd_Stem_girth_after_recovery_mm": {
"file": "Islam et al. 2022 \u00b7 mungbean CRD \u00b7 Stem girth after recovery (mm) (reconstructed from means and SE)",
"csv": "Treatment,Shoot_height_after_stress_cm,Shoot_height_after_recovery_cm,Shoot_DW_after_stress_g,Shoot_DW_after_recovery_g,Root_DW_after_stress_g,Root_DW_after_recovery_g,Stem_girth_after_stress_mm,Stem_girth_after_recovery_mm,Pod_length_cm,Pods_per_plant,Thousand_seed_weight_g,Seed_yield_g_per_plant\nControl,15.4495,29.5384,2.1309,8.6575,0.3235,1.7373,4.0996,6.9470,8.0185,30.0023,49.1015,15.0990\nControl,16.4565,31.9861,2.2703,9.3392,0.3545,1.8458,4.5799,7.0090,8.3128,32.0008,50.4338,16.0130\nControl,17.4635,34.4339,2.4097,10.0208,0.3855,1.9542,5.0601,7.0710,8.6072,33.9992,51.7662,16.9270\nControl,18.4705,36.8816,2.5491,10.7025,0.4165,2.0627,5.5404,7.1330,8.9015,35.9977,53.0985,17.8410\nWL,10.3140,19.3986,1.2609,5.0250,0.1968,0.9876,2.7047,4.1426,6.9085,20.0472,41.7235,8.8129\nWL,10.9647,20.7929,1.4003,5.2883,0.2123,1.1425,2.9216,4.5609,7.2028,20.6824,43.3812,9.2776\nWL,11.6153,22.1871,1.5397,5.5517,0.2277,1.2975,3.1384,4.9791,7.4972,21.3176,45.0388,9.7424\nWL,12.2660,23.5814,1.6791,5.8150,0.2432,1.4524,3.3553,5.3974,7.7915,21.9528,46.6965,10.2071\nCK_WL,14.2211,27.5922,1.8906,6.7358,0.2668,1.5106,3.9341,5.9452,7.7976,22.5840,41.7520,10.4528\nCK_WL,14.9337,28.4907,1.9835,7.1386,0.2823,1.6035,4.0580,6.2551,7.9525,24.8613,45.3307,11.4443\nCK_WL,15.6463,29.3893,2.0765,7.5414,0.2977,1.6965,4.1820,6.5649,8.1075,27.1387,48.9093,12.4357\nCK_WL,16.3589,30.2878,2.1694,7.9442,0.3132,1.7894,4.3059,6.8748,8.2624,29.4160,52.4880,13.4272\nGA3_WL,13.4031,25.5046,1.8003,6.0829,0.2468,1.2311,3.6811,5.5017,7.7109,24.0472,41.8613,10.7231\nGA3_WL,13.9144,26.2482,1.8468,6.5476,0.2623,1.4170,3.8670,5.7806,7.8503,24.6824,44.7738,11.2344\nGA3_WL,14.4256,26.9918,1.8932,7.0124,0.2777,1.6030,4.0530,6.0594,7.9897,25.3176,47.6862,11.7456\nGA3_WL,14.9369,27.7354,1.9397,7.4771,0.2932,1.7889,4.2389,6.3383,8.1291,25.9528,50.5987,12.2569\n",
"stmt": "Completely randomized design: four treatments (Control; WL = waterlogged, water-sprayed; CK_WL = waterlogged, cytokinin-sprayed; GA3_WL = waterlogged, gibberellic acid-sprayed), four pots per treatment. Response: Stem girth after recovery (mm). The data are rebuilt from the published means and standard errors, so ANOVA and LSD equal the paper, but residual checks are not meaningful.",
"roles": {
"Treatment": "fac",
"Shoot_height_after_stress_cm": "ign",
"Shoot_height_after_recovery_cm": "ign",
"Shoot_DW_after_stress_g": "ign",
"Shoot_DW_after_recovery_g": "ign",
"Root_DW_after_stress_g": "ign",
"Root_DW_after_recovery_g": "ign",
"Stem_girth_after_stress_mm": "ign",
"Stem_girth_after_recovery_mm": "resp",
"Pod_length_cm": "ign",
"Pods_per_plant": "ign",
"Thousand_seed_weight_g": "ign",
"Seed_yield_g_per_plant": "ign"
}
},
"crd_Pod_length_cm": {
"file": "Islam et al. 2022 \u00b7 mungbean CRD \u00b7 Pod length (cm) (reconstructed from means and SE)",
"csv": "Treatment,Shoot_height_after_stress_cm,Shoot_height_after_recovery_cm,Shoot_DW_after_stress_g,Shoot_DW_after_recovery_g,Root_DW_after_stress_g,Root_DW_after_recovery_g,Stem_girth_after_stress_mm,Stem_girth_after_recovery_mm,Pod_length_cm,Pods_per_plant,Thousand_seed_weight_g,Seed_yield_g_per_plant\nControl,15.4495,29.5384,2.1309,8.6575,0.3235,1.7373,4.0996,6.9470,8.0185,30.0023,49.1015,15.0990\nControl,16.4565,31.9861,2.2703,9.3392,0.3545,1.8458,4.5799,7.0090,8.3128,32.0008,50.4338,16.0130\nControl,17.4635,34.4339,2.4097,10.0208,0.3855,1.9542,5.0601,7.0710,8.6072,33.9992,51.7662,16.9270\nControl,18.4705,36.8816,2.5491,10.7025,0.4165,2.0627,5.5404,7.1330,8.9015,35.9977,53.0985,17.8410\nWL,10.3140,19.3986,1.2609,5.0250,0.1968,0.9876,2.7047,4.1426,6.9085,20.0472,41.7235,8.8129\nWL,10.9647,20.7929,1.4003,5.2883,0.2123,1.1425,2.9216,4.5609,7.2028,20.6824,43.3812,9.2776\nWL,11.6153,22.1871,1.5397,5.5517,0.2277,1.2975,3.1384,4.9791,7.4972,21.3176,45.0388,9.7424\nWL,12.2660,23.5814,1.6791,5.8150,0.2432,1.4524,3.3553,5.3974,7.7915,21.9528,46.6965,10.2071\nCK_WL,14.2211,27.5922,1.8906,6.7358,0.2668,1.5106,3.9341,5.9452,7.7976,22.5840,41.7520,10.4528\nCK_WL,14.9337,28.4907,1.9835,7.1386,0.2823,1.6035,4.0580,6.2551,7.9525,24.8613,45.3307,11.4443\nCK_WL,15.6463,29.3893,2.0765,7.5414,0.2977,1.6965,4.1820,6.5649,8.1075,27.1387,48.9093,12.4357\nCK_WL,16.3589,30.2878,2.1694,7.9442,0.3132,1.7894,4.3059,6.8748,8.2624,29.4160,52.4880,13.4272\nGA3_WL,13.4031,25.5046,1.8003,6.0829,0.2468,1.2311,3.6811,5.5017,7.7109,24.0472,41.8613,10.7231\nGA3_WL,13.9144,26.2482,1.8468,6.5476,0.2623,1.4170,3.8670,5.7806,7.8503,24.6824,44.7738,11.2344\nGA3_WL,14.4256,26.9918,1.8932,7.0124,0.2777,1.6030,4.0530,6.0594,7.9897,25.3176,47.6862,11.7456\nGA3_WL,14.9369,27.7354,1.9397,7.4771,0.2932,1.7889,4.2389,6.3383,8.1291,25.9528,50.5987,12.2569\n",
"stmt": "Completely randomized design: four treatments (Control; WL = waterlogged, water-sprayed; CK_WL = waterlogged, cytokinin-sprayed; GA3_WL = waterlogged, gibberellic acid-sprayed), four pots per treatment. Response: Pod length (cm). The data are rebuilt from the published means and standard errors, so ANOVA and LSD equal the paper, but residual checks are not meaningful.",
"roles": {
"Treatment": "fac",
"Shoot_height_after_stress_cm": "ign",
"Shoot_height_after_recovery_cm": "ign",
"Shoot_DW_after_stress_g": "ign",
"Shoot_DW_after_recovery_g": "ign",
"Root_DW_after_stress_g": "ign",
"Root_DW_after_recovery_g": "ign",
"Stem_girth_after_stress_mm": "ign",
"Stem_girth_after_recovery_mm": "ign",
"Pod_length_cm": "resp",
"Pods_per_plant": "ign",
"Thousand_seed_weight_g": "ign",
"Seed_yield_g_per_plant": "ign"
}
},
"crd_Pods_per_plant": {
"file": "Islam et al. 2022 \u00b7 mungbean CRD \u00b7 Pods per plant (reconstructed from means and SE)",
"csv": "Treatment,Shoot_height_after_stress_cm,Shoot_height_after_recovery_cm,Shoot_DW_after_stress_g,Shoot_DW_after_recovery_g,Root_DW_after_stress_g,Root_DW_after_recovery_g,Stem_girth_after_stress_mm,Stem_girth_after_recovery_mm,Pod_length_cm,Pods_per_plant,Thousand_seed_weight_g,Seed_yield_g_per_plant\nControl,15.4495,29.5384,2.1309,8.6575,0.3235,1.7373,4.0996,6.9470,8.0185,30.0023,49.1015,15.0990\nControl,16.4565,31.9861,2.2703,9.3392,0.3545,1.8458,4.5799,7.0090,8.3128,32.0008,50.4338,16.0130\nControl,17.4635,34.4339,2.4097,10.0208,0.3855,1.9542,5.0601,7.0710,8.6072,33.9992,51.7662,16.9270\nControl,18.4705,36.8816,2.5491,10.7025,0.4165,2.0627,5.5404,7.1330,8.9015,35.9977,53.0985,17.8410\nWL,10.3140,19.3986,1.2609,5.0250,0.1968,0.9876,2.7047,4.1426,6.9085,20.0472,41.7235,8.8129\nWL,10.9647,20.7929,1.4003,5.2883,0.2123,1.1425,2.9216,4.5609,7.2028,20.6824,43.3812,9.2776\nWL,11.6153,22.1871,1.5397,5.5517,0.2277,1.2975,3.1384,4.9791,7.4972,21.3176,45.0388,9.7424\nWL,12.2660,23.5814,1.6791,5.8150,0.2432,1.4524,3.3553,5.3974,7.7915,21.9528,46.6965,10.2071\nCK_WL,14.2211,27.5922,1.8906,6.7358,0.2668,1.5106,3.9341,5.9452,7.7976,22.5840,41.7520,10.4528\nCK_WL,14.9337,28.4907,1.9835,7.1386,0.2823,1.6035,4.0580,6.2551,7.9525,24.8613,45.3307,11.4443\nCK_WL,15.6463,29.3893,2.0765,7.5414,0.2977,1.6965,4.1820,6.5649,8.1075,27.1387,48.9093,12.4357\nCK_WL,16.3589,30.2878,2.1694,7.9442,0.3132,1.7894,4.3059,6.8748,8.2624,29.4160,52.4880,13.4272\nGA3_WL,13.4031,25.5046,1.8003,6.0829,0.2468,1.2311,3.6811,5.5017,7.7109,24.0472,41.8613,10.7231\nGA3_WL,13.9144,26.2482,1.8468,6.5476,0.2623,1.4170,3.8670,5.7806,7.8503,24.6824,44.7738,11.2344\nGA3_WL,14.4256,26.9918,1.8932,7.0124,0.2777,1.6030,4.0530,6.0594,7.9897,25.3176,47.6862,11.7456\nGA3_WL,14.9369,27.7354,1.9397,7.4771,0.2932,1.7889,4.2389,6.3383,8.1291,25.9528,50.5987,12.2569\n",
"stmt": "Completely randomized design: four treatments (Control; WL = waterlogged, water-sprayed; CK_WL = waterlogged, cytokinin-sprayed; GA3_WL = waterlogged, gibberellic acid-sprayed), four pots per treatment. Response: Pods per plant. The data are rebuilt from the published means and standard errors, so ANOVA and LSD equal the paper, but residual checks are not meaningful.",
"roles": {
"Treatment": "fac",
"Shoot_height_after_stress_cm": "ign",
"Shoot_height_after_recovery_cm": "ign",
"Shoot_DW_after_stress_g": "ign",
"Shoot_DW_after_recovery_g": "ign",
"Root_DW_after_stress_g": "ign",
"Root_DW_after_recovery_g": "ign",
"Stem_girth_after_stress_mm": "ign",
"Stem_girth_after_recovery_mm": "ign",
"Pod_length_cm": "ign",
"Pods_per_plant": "resp",
"Thousand_seed_weight_g": "ign",
"Seed_yield_g_per_plant": "ign"
}
},
"crd_Thousand_seed_weight_g": {
"file": "Islam et al. 2022 \u00b7 mungbean CRD \u00b7 Thousand seed weight (g) (reconstructed from means and SE)",
"csv": "Treatment,Shoot_height_after_stress_cm,Shoot_height_after_recovery_cm,Shoot_DW_after_stress_g,Shoot_DW_after_recovery_g,Root_DW_after_stress_g,Root_DW_after_recovery_g,Stem_girth_after_stress_mm,Stem_girth_after_recovery_mm,Pod_length_cm,Pods_per_plant,Thousand_seed_weight_g,Seed_yield_g_per_plant\nControl,15.4495,29.5384,2.1309,8.6575,0.3235,1.7373,4.0996,6.9470,8.0185,30.0023,49.1015,15.0990\nControl,16.4565,31.9861,2.2703,9.3392,0.3545,1.8458,4.5799,7.0090,8.3128,32.0008,50.4338,16.0130\nControl,17.4635,34.4339,2.4097,10.0208,0.3855,1.9542,5.0601,7.0710,8.6072,33.9992,51.7662,16.9270\nControl,18.4705,36.8816,2.5491,10.7025,0.4165,2.0627,5.5404,7.1330,8.9015,35.9977,53.0985,17.8410\nWL,10.3140,19.3986,1.2609,5.0250,0.1968,0.9876,2.7047,4.1426,6.9085,20.0472,41.7235,8.8129\nWL,10.9647,20.7929,1.4003,5.2883,0.2123,1.1425,2.9216,4.5609,7.2028,20.6824,43.3812,9.2776\nWL,11.6153,22.1871,1.5397,5.5517,0.2277,1.2975,3.1384,4.9791,7.4972,21.3176,45.0388,9.7424\nWL,12.2660,23.5814,1.6791,5.8150,0.2432,1.4524,3.3553,5.3974,7.7915,21.9528,46.6965,10.2071\nCK_WL,14.2211,27.5922,1.8906,6.7358,0.2668,1.5106,3.9341,5.9452,7.7976,22.5840,41.7520,10.4528\nCK_WL,14.9337,28.4907,1.9835,7.1386,0.2823,1.6035,4.0580,6.2551,7.9525,24.8613,45.3307,11.4443\nCK_WL,15.6463,29.3893,2.0765,7.5414,0.2977,1.6965,4.1820,6.5649,8.1075,27.1387,48.9093,12.4357\nCK_WL,16.3589,30.2878,2.1694,7.9442,0.3132,1.7894,4.3059,6.8748,8.2624,29.4160,52.4880,13.4272\nGA3_WL,13.4031,25.5046,1.8003,6.0829,0.2468,1.2311,3.6811,5.5017,7.7109,24.0472,41.8613,10.7231\nGA3_WL,13.9144,26.2482,1.8468,6.5476,0.2623,1.4170,3.8670,5.7806,7.8503,24.6824,44.7738,11.2344\nGA3_WL,14.4256,26.9918,1.8932,7.0124,0.2777,1.6030,4.0530,6.0594,7.9897,25.3176,47.6862,11.7456\nGA3_WL,14.9369,27.7354,1.9397,7.4771,0.2932,1.7889,4.2389,6.3383,8.1291,25.9528,50.5987,12.2569\n",
"stmt": "Completely randomized design: four treatments (Control; WL = waterlogged, water-sprayed; CK_WL = waterlogged, cytokinin-sprayed; GA3_WL = waterlogged, gibberellic acid-sprayed), four pots per treatment. Response: Thousand seed weight (g). The data are rebuilt from the published means and standard errors, so ANOVA and LSD equal the paper, but residual checks are not meaningful.",
"roles": {
"Treatment": "fac",
"Shoot_height_after_stress_cm": "ign",
"Shoot_height_after_recovery_cm": "ign",
"Shoot_DW_after_stress_g": "ign",
"Shoot_DW_after_recovery_g": "ign",
"Root_DW_after_stress_g": "ign",
"Root_DW_after_recovery_g": "ign",
"Stem_girth_after_stress_mm": "ign",
"Stem_girth_after_recovery_mm": "ign",
"Pod_length_cm": "ign",
"Pods_per_plant": "ign",
"Thousand_seed_weight_g": "resp",
"Seed_yield_g_per_plant": "ign"
}
},
"crd_Seed_yield_g_per_plant": {
"file": "Islam et al. 2022 \u00b7 mungbean CRD \u00b7 Seed yield (g per plant) (reconstructed from means and SE)",
"csv": "Treatment,Shoot_height_after_stress_cm,Shoot_height_after_recovery_cm,Shoot_DW_after_stress_g,Shoot_DW_after_recovery_g,Root_DW_after_stress_g,Root_DW_after_recovery_g,Stem_girth_after_stress_mm,Stem_girth_after_recovery_mm,Pod_length_cm,Pods_per_plant,Thousand_seed_weight_g,Seed_yield_g_per_plant\nControl,15.4495,29.5384,2.1309,8.6575,0.3235,1.7373,4.0996,6.9470,8.0185,30.0023,49.1015,15.0990\nControl,16.4565,31.9861,2.2703,9.3392,0.3545,1.8458,4.5799,7.0090,8.3128,32.0008,50.4338,16.0130\nControl,17.4635,34.4339,2.4097,10.0208,0.3855,1.9542,5.0601,7.0710,8.6072,33.9992,51.7662,16.9270\nControl,18.4705,36.8816,2.5491,10.7025,0.4165,2.0627,5.5404,7.1330,8.9015,35.9977,53.0985,17.8410\nWL,10.3140,19.3986,1.2609,5.0250,0.1968,0.9876,2.7047,4.1426,6.9085,20.0472,41.7235,8.8129\nWL,10.9647,20.7929,1.4003,5.2883,0.2123,1.1425,2.9216,4.5609,7.2028,20.6824,43.3812,9.2776\nWL,11.6153,22.1871,1.5397,5.5517,0.2277,1.2975,3.1384,4.9791,7.4972,21.3176,45.0388,9.7424\nWL,12.2660,23.5814,1.6791,5.8150,0.2432,1.4524,3.3553,5.3974,7.7915,21.9528,46.6965,10.2071\nCK_WL,14.2211,27.5922,1.8906,6.7358,0.2668,1.5106,3.9341,5.9452,7.7976,22.5840,41.7520,10.4528\nCK_WL,14.9337,28.4907,1.9835,7.1386,0.2823,1.6035,4.0580,6.2551,7.9525,24.8613,45.3307,11.4443\nCK_WL,15.6463,29.3893,2.0765,7.5414,0.2977,1.6965,4.1820,6.5649,8.1075,27.1387,48.9093,12.4357\nCK_WL,16.3589,30.2878,2.1694,7.9442,0.3132,1.7894,4.3059,6.8748,8.2624,29.4160,52.4880,13.4272\nGA3_WL,13.4031,25.5046,1.8003,6.0829,0.2468,1.2311,3.6811,5.5017,7.7109,24.0472,41.8613,10.7231\nGA3_WL,13.9144,26.2482,1.8468,6.5476,0.2623,1.4170,3.8670,5.7806,7.8503,24.6824,44.7738,11.2344\nGA3_WL,14.4256,26.9918,1.8932,7.0124,0.2777,1.6030,4.0530,6.0594,7.9897,25.3176,47.6862,11.7456\nGA3_WL,14.9369,27.7354,1.9397,7.4771,0.2932,1.7889,4.2389,6.3383,8.1291,25.9528,50.5987,12.2569\n",
"stmt": "Completely randomized design: four treatments (Control; WL = waterlogged, water-sprayed; CK_WL = waterlogged, cytokinin-sprayed; GA3_WL = waterlogged, gibberellic acid-sprayed), four pots per treatment. Response: Seed yield (g per plant). The data are rebuilt from the published means and standard errors, so ANOVA and LSD equal the paper, but residual checks are not meaningful.",
"roles": {
"Treatment": "fac",
"Shoot_height_after_stress_cm": "ign",
"Shoot_height_after_recovery_cm": "ign",
"Shoot_DW_after_stress_g": "ign",
"Shoot_DW_after_recovery_g": "ign",
"Root_DW_after_stress_g": "ign",
"Root_DW_after_recovery_g": "ign",
"Stem_girth_after_stress_mm": "ign",
"Stem_girth_after_recovery_mm": "ign",
"Pod_length_cm": "ign",
"Pods_per_plant": "ign",
"Thousand_seed_weight_g": "ign",
"Seed_yield_g_per_plant": "resp"
}
},
"rcbd_PN": {
"file": "Oguz et al. 2023 \u00b7 wheat seed priming \u00b7 Plants per m2",
"csv": "Treatment,Replicate,PN,PHH_cm,SL_cm,SGN,SGY,GY_kg_per_da,TGW_g\nRosemary,1,446,85.28,7,21,7,256.6,42.3\nRosemary,2,445,81.21,9.5,21,8,256.5,43.2\nRosemary,3,447,86.42,10,19,6,256.4,41.5\nRosemary,4,445,82.71,10,12,5,256.3,42.9\nRosemary,5,448,88.34,9,18,9,256.7,44.5\nRosemary,6,446,80.46,8,23,10,256.8,45.6\nRosemary,7,444,87.31,9,17,8,256.9,43.4\nRosemary,8,443,84.76,10.5,19,7,256.2,41.6\nRosemary,9,448,85.94,10.5,14,9,256.1,44.2\nRosemary,10,444,86.34,9.5,15,6,256.7,43.8\nSage,1,432,81.33,9,14,8,234.4,40.2\nSage,2,431,79.12,9,25,9,234.3,40.3\nSage,3,430,81.91,10,20,8,234.5,41.5\nSage,4,433,82.13,10.5,24,9,234.4,39.5\nSage,5,434,83.46,9.5,21,9,234.6,38.4\nSage,6,435,80.46,8,31,8,234.7,42.1\nSage,7,430,79.37,9.5,18,9,234.2,40.5\nSage,8,431,79.16,9,21,10,234.0,41.0\nSage,9,431,81.08,8.5,13,8,234.1,37.9\nSage,10,430,79.91,8,20,8,234.4,40.0\nLavender,1,428,91.81,10,18,6,224.8,40.1\nLavender,2,429,93.29,10,18,5,224.9,38.5\nLavender,3,430,92.41,9.5,16,8,224.7,39.1\nLavender,4,427,90.13,9,17,7,224.6,40.8\nLavender,5,428,89.46,10.5,12,6,224.5,39.9\nLavender,6,431,92.46,9,10,9,224.2,38.1\nLavender,7,429,90.89,10,18,5,224.1,37.6\nLavender,8,428,93.49,9,22,6,224.8,39.4\nLavender,9,431,94.15,9,20,5,224.8,41.2\nLavender,10,430,90.56,9.5,18,8,224.8,41.1\nControl,1,430,98.75,10,26,6,219.2,37.6\nControl,2,431,101.34,8,17,5,219.3,34.6\nControl,3,432,99.64,9,17,8,219.6,35.5\nControl,4,434,98.12,8.5,19,7,219.5,36.4\nControl,5,428,97.46,8.5,22,6,219.7,35.9\nControl,6,429,100.76,9,17,5,219.4,38.0\nControl,7,427,97.64,9,16,6,219.2,33.4\nControl,8,430,102.84,10,18,6,219.3,35.0\nControl,9,431,99.46,10.5,18,7,219.0,36.6\nControl,10,429,98.53,12,19,8,219.2,37.9\n",
"stmt": "Wheat field experiment: four seed treatments (rosemary, sage, lavender essential oil and control), ten observations per treatment (rows Replicate 1 to 10), analysed as a completely randomized one-factor design. Response: Plants per m2.",
"roles": {
"Treatment": "fac",
"Replicate": "ign",
"PN": "resp",
"PHH_cm": "ign",
"SL_cm": "ign",
"SGN": "ign",
"SGY": "ign",
"GY_kg_per_da": "ign",
"TGW_g": "ign"
}
},
"rcbd_PHH_cm": {
"file": "Oguz et al. 2023 \u00b7 wheat seed priming \u00b7 Plant height (cm)",
"csv": "Treatment,Replicate,PN,PHH_cm,SL_cm,SGN,SGY,GY_kg_per_da,TGW_g\nRosemary,1,446,85.28,7,21,7,256.6,42.3\nRosemary,2,445,81.21,9.5,21,8,256.5,43.2\nRosemary,3,447,86.42,10,19,6,256.4,41.5\nRosemary,4,445,82.71,10,12,5,256.3,42.9\nRosemary,5,448,88.34,9,18,9,256.7,44.5\nRosemary,6,446,80.46,8,23,10,256.8,45.6\nRosemary,7,444,87.31,9,17,8,256.9,43.4\nRosemary,8,443,84.76,10.5,19,7,256.2,41.6\nRosemary,9,448,85.94,10.5,14,9,256.1,44.2\nRosemary,10,444,86.34,9.5,15,6,256.7,43.8\nSage,1,432,81.33,9,14,8,234.4,40.2\nSage,2,431,79.12,9,25,9,234.3,40.3\nSage,3,430,81.91,10,20,8,234.5,41.5\nSage,4,433,82.13,10.5,24,9,234.4,39.5\nSage,5,434,83.46,9.5,21,9,234.6,38.4\nSage,6,435,80.46,8,31,8,234.7,42.1\nSage,7,430,79.37,9.5,18,9,234.2,40.5\nSage,8,431,79.16,9,21,10,234.0,41.0\nSage,9,431,81.08,8.5,13,8,234.1,37.9\nSage,10,430,79.91,8,20,8,234.4,40.0\nLavender,1,428,91.81,10,18,6,224.8,40.1\nLavender,2,429,93.29,10,18,5,224.9,38.5\nLavender,3,430,92.41,9.5,16,8,224.7,39.1\nLavender,4,427,90.13,9,17,7,224.6,40.8\nLavender,5,428,89.46,10.5,12,6,224.5,39.9\nLavender,6,431,92.46,9,10,9,224.2,38.1\nLavender,7,429,90.89,10,18,5,224.1,37.6\nLavender,8,428,93.49,9,22,6,224.8,39.4\nLavender,9,431,94.15,9,20,5,224.8,41.2\nLavender,10,430,90.56,9.5,18,8,224.8,41.1\nControl,1,430,98.75,10,26,6,219.2,37.6\nControl,2,431,101.34,8,17,5,219.3,34.6\nControl,3,432,99.64,9,17,8,219.6,35.5\nControl,4,434,98.12,8.5,19,7,219.5,36.4\nControl,5,428,97.46,8.5,22,6,219.7,35.9\nControl,6,429,100.76,9,17,5,219.4,38.0\nControl,7,427,97.64,9,16,6,219.2,33.4\nControl,8,430,102.84,10,18,6,219.3,35.0\nControl,9,431,99.46,10.5,18,7,219.0,36.6\nControl,10,429,98.53,12,19,8,219.2,37.9\n",
"stmt": "Wheat field experiment: four seed treatments (rosemary, sage, lavender essential oil and control), ten observations per treatment (rows Replicate 1 to 10), analysed as a completely randomized one-factor design. Response: Plant height (cm).",
"roles": {
"Treatment": "fac",
"Replicate": "ign",
"PN": "ign",
"PHH_cm": "resp",
"SL_cm": "ign",
"SGN": "ign",
"SGY": "ign",
"GY_kg_per_da": "ign",
"TGW_g": "ign"
}
},
"rcbd_SL_cm": {
"file": "Oguz et al. 2023 \u00b7 wheat seed priming \u00b7 Spike length (cm)",
"csv": "Treatment,Replicate,PN,PHH_cm,SL_cm,SGN,SGY,GY_kg_per_da,TGW_g\nRosemary,1,446,85.28,7,21,7,256.6,42.3\nRosemary,2,445,81.21,9.5,21,8,256.5,43.2\nRosemary,3,447,86.42,10,19,6,256.4,41.5\nRosemary,4,445,82.71,10,12,5,256.3,42.9\nRosemary,5,448,88.34,9,18,9,256.7,44.5\nRosemary,6,446,80.46,8,23,10,256.8,45.6\nRosemary,7,444,87.31,9,17,8,256.9,43.4\nRosemary,8,443,84.76,10.5,19,7,256.2,41.6\nRosemary,9,448,85.94,10.5,14,9,256.1,44.2\nRosemary,10,444,86.34,9.5,15,6,256.7,43.8\nSage,1,432,81.33,9,14,8,234.4,40.2\nSage,2,431,79.12,9,25,9,234.3,40.3\nSage,3,430,81.91,10,20,8,234.5,41.5\nSage,4,433,82.13,10.5,24,9,234.4,39.5\nSage,5,434,83.46,9.5,21,9,234.6,38.4\nSage,6,435,80.46,8,31,8,234.7,42.1\nSage,7,430,79.37,9.5,18,9,234.2,40.5\nSage,8,431,79.16,9,21,10,234.0,41.0\nSage,9,431,81.08,8.5,13,8,234.1,37.9\nSage,10,430,79.91,8,20,8,234.4,40.0\nLavender,1,428,91.81,10,18,6,224.8,40.1\nLavender,2,429,93.29,10,18,5,224.9,38.5\nLavender,3,430,92.41,9.5,16,8,224.7,39.1\nLavender,4,427,90.13,9,17,7,224.6,40.8\nLavender,5,428,89.46,10.5,12,6,224.5,39.9\nLavender,6,431,92.46,9,10,9,224.2,38.1\nLavender,7,429,90.89,10,18,5,224.1,37.6\nLavender,8,428,93.49,9,22,6,224.8,39.4\nLavender,9,431,94.15,9,20,5,224.8,41.2\nLavender,10,430,90.56,9.5,18,8,224.8,41.1\nControl,1,430,98.75,10,26,6,219.2,37.6\nControl,2,431,101.34,8,17,5,219.3,34.6\nControl,3,432,99.64,9,17,8,219.6,35.5\nControl,4,434,98.12,8.5,19,7,219.5,36.4\nControl,5,428,97.46,8.5,22,6,219.7,35.9\nControl,6,429,100.76,9,17,5,219.4,38.0\nControl,7,427,97.64,9,16,6,219.2,33.4\nControl,8,430,102.84,10,18,6,219.3,35.0\nControl,9,431,99.46,10.5,18,7,219.0,36.6\nControl,10,429,98.53,12,19,8,219.2,37.9\n",
"stmt": "Wheat field experiment: four seed treatments (rosemary, sage, lavender essential oil and control), ten observations per treatment (rows Replicate 1 to 10), analysed as a completely randomized one-factor design. Response: Spike length (cm).",
"roles": {
"Treatment": "fac",
"Replicate": "ign",
"PN": "ign",
"PHH_cm": "ign",
"SL_cm": "resp",
"SGN": "ign",
"SGY": "ign",
"GY_kg_per_da": "ign",
"TGW_g": "ign"
}
},
"rcbd_SGN": {
"file": "Oguz et al. 2023 \u00b7 wheat seed priming \u00b7 Grains per spike",
"csv": "Treatment,Replicate,PN,PHH_cm,SL_cm,SGN,SGY,GY_kg_per_da,TGW_g\nRosemary,1,446,85.28,7,21,7,256.6,42.3\nRosemary,2,445,81.21,9.5,21,8,256.5,43.2\nRosemary,3,447,86.42,10,19,6,256.4,41.5\nRosemary,4,445,82.71,10,12,5,256.3,42.9\nRosemary,5,448,88.34,9,18,9,256.7,44.5\nRosemary,6,446,80.46,8,23,10,256.8,45.6\nRosemary,7,444,87.31,9,17,8,256.9,43.4\nRosemary,8,443,84.76,10.5,19,7,256.2,41.6\nRosemary,9,448,85.94,10.5,14,9,256.1,44.2\nRosemary,10,444,86.34,9.5,15,6,256.7,43.8\nSage,1,432,81.33,9,14,8,234.4,40.2\nSage,2,431,79.12,9,25,9,234.3,40.3\nSage,3,430,81.91,10,20,8,234.5,41.5\nSage,4,433,82.13,10.5,24,9,234.4,39.5\nSage,5,434,83.46,9.5,21,9,234.6,38.4\nSage,6,435,80.46,8,31,8,234.7,42.1\nSage,7,430,79.37,9.5,18,9,234.2,40.5\nSage,8,431,79.16,9,21,10,234.0,41.0\nSage,9,431,81.08,8.5,13,8,234.1,37.9\nSage,10,430,79.91,8,20,8,234.4,40.0\nLavender,1,428,91.81,10,18,6,224.8,40.1\nLavender,2,429,93.29,10,18,5,224.9,38.5\nLavender,3,430,92.41,9.5,16,8,224.7,39.1\nLavender,4,427,90.13,9,17,7,224.6,40.8\nLavender,5,428,89.46,10.5,12,6,224.5,39.9\nLavender,6,431,92.46,9,10,9,224.2,38.1\nLavender,7,429,90.89,10,18,5,224.1,37.6\nLavender,8,428,93.49,9,22,6,224.8,39.4\nLavender,9,431,94.15,9,20,5,224.8,41.2\nLavender,10,430,90.56,9.5,18,8,224.8,41.1\nControl,1,430,98.75,10,26,6,219.2,37.6\nControl,2,431,101.34,8,17,5,219.3,34.6\nControl,3,432,99.64,9,17,8,219.6,35.5\nControl,4,434,98.12,8.5,19,7,219.5,36.4\nControl,5,428,97.46,8.5,22,6,219.7,35.9\nControl,6,429,100.76,9,17,5,219.4,38.0\nControl,7,427,97.64,9,16,6,219.2,33.4\nControl,8,430,102.84,10,18,6,219.3,35.0\nControl,9,431,99.46,10.5,18,7,219.0,36.6\nControl,10,429,98.53,12,19,8,219.2,37.9\n",
"stmt": "Wheat field experiment: four seed treatments (rosemary, sage, lavender essential oil and control), ten observations per treatment (rows Replicate 1 to 10), analysed as a completely randomized one-factor design. Response: Grains per spike.",
"roles": {
"Treatment": "fac",
"Replicate": "ign",
"PN": "ign",
"PHH_cm": "ign",
"SL_cm": "ign",
"SGN": "resp",
"SGY": "ign",
"GY_kg_per_da": "ign",
"TGW_g": "ign"
}
},
"rcbd_SGY": {
"file": "Oguz et al. 2023 \u00b7 wheat seed priming \u00b7 Spike grain yield (g)",
"csv": "Treatment,Replicate,PN,PHH_cm,SL_cm,SGN,SGY,GY_kg_per_da,TGW_g\nRosemary,1,446,85.28,7,21,7,256.6,42.3\nRosemary,2,445,81.21,9.5,21,8,256.5,43.2\nRosemary,3,447,86.42,10,19,6,256.4,41.5\nRosemary,4,445,82.71,10,12,5,256.3,42.9\nRosemary,5,448,88.34,9,18,9,256.7,44.5\nRosemary,6,446,80.46,8,23,10,256.8,45.6\nRosemary,7,444,87.31,9,17,8,256.9,43.4\nRosemary,8,443,84.76,10.5,19,7,256.2,41.6\nRosemary,9,448,85.94,10.5,14,9,256.1,44.2\nRosemary,10,444,86.34,9.5,15,6,256.7,43.8\nSage,1,432,81.33,9,14,8,234.4,40.2\nSage,2,431,79.12,9,25,9,234.3,40.3\nSage,3,430,81.91,10,20,8,234.5,41.5\nSage,4,433,82.13,10.5,24,9,234.4,39.5\nSage,5,434,83.46,9.5,21,9,234.6,38.4\nSage,6,435,80.46,8,31,8,234.7,42.1\nSage,7,430,79.37,9.5,18,9,234.2,40.5\nSage,8,431,79.16,9,21,10,234.0,41.0\nSage,9,431,81.08,8.5,13,8,234.1,37.9\nSage,10,430,79.91,8,20,8,234.4,40.0\nLavender,1,428,91.81,10,18,6,224.8,40.1\nLavender,2,429,93.29,10,18,5,224.9,38.5\nLavender,3,430,92.41,9.5,16,8,224.7,39.1\nLavender,4,427,90.13,9,17,7,224.6,40.8\nLavender,5,428,89.46,10.5,12,6,224.5,39.9\nLavender,6,431,92.46,9,10,9,224.2,38.1\nLavender,7,429,90.89,10,18,5,224.1,37.6\nLavender,8,428,93.49,9,22,6,224.8,39.4\nLavender,9,431,94.15,9,20,5,224.8,41.2\nLavender,10,430,90.56,9.5,18,8,224.8,41.1\nControl,1,430,98.75,10,26,6,219.2,37.6\nControl,2,431,101.34,8,17,5,219.3,34.6\nControl,3,432,99.64,9,17,8,219.6,35.5\nControl,4,434,98.12,8.5,19,7,219.5,36.4\nControl,5,428,97.46,8.5,22,6,219.7,35.9\nControl,6,429,100.76,9,17,5,219.4,38.0\nControl,7,427,97.64,9,16,6,219.2,33.4\nControl,8,430,102.84,10,18,6,219.3,35.0\nControl,9,431,99.46,10.5,18,7,219.0,36.6\nControl,10,429,98.53,12,19,8,219.2,37.9\n",
"stmt": "Wheat field experiment: four seed treatments (rosemary, sage, lavender essential oil and control), ten observations per treatment (rows Replicate 1 to 10), analysed as a completely randomized one-factor design. Response: Spike grain yield (g).",
"roles": {
"Treatment": "fac",
"Replicate": "ign",
"PN": "ign",
"PHH_cm": "ign",
"SL_cm": "ign",
"SGN": "ign",
"SGY": "resp",
"GY_kg_per_da": "ign",
"TGW_g": "ign"
}
},
"rcbd_GY_kg_per_da": {
"file": "Oguz et al. 2023 \u00b7 wheat seed priming \u00b7 Grain yield (kg/da)",
"csv": "Treatment,Replicate,PN,PHH_cm,SL_cm,SGN,SGY,GY_kg_per_da,TGW_g\nRosemary,1,446,85.28,7,21,7,256.6,42.3\nRosemary,2,445,81.21,9.5,21,8,256.5,43.2\nRosemary,3,447,86.42,10,19,6,256.4,41.5\nRosemary,4,445,82.71,10,12,5,256.3,42.9\nRosemary,5,448,88.34,9,18,9,256.7,44.5\nRosemary,6,446,80.46,8,23,10,256.8,45.6\nRosemary,7,444,87.31,9,17,8,256.9,43.4\nRosemary,8,443,84.76,10.5,19,7,256.2,41.6\nRosemary,9,448,85.94,10.5,14,9,256.1,44.2\nRosemary,10,444,86.34,9.5,15,6,256.7,43.8\nSage,1,432,81.33,9,14,8,234.4,40.2\nSage,2,431,79.12,9,25,9,234.3,40.3\nSage,3,430,81.91,10,20,8,234.5,41.5\nSage,4,433,82.13,10.5,24,9,234.4,39.5\nSage,5,434,83.46,9.5,21,9,234.6,38.4\nSage,6,435,80.46,8,31,8,234.7,42.1\nSage,7,430,79.37,9.5,18,9,234.2,40.5\nSage,8,431,79.16,9,21,10,234.0,41.0\nSage,9,431,81.08,8.5,13,8,234.1,37.9\nSage,10,430,79.91,8,20,8,234.4,40.0\nLavender,1,428,91.81,10,18,6,224.8,40.1\nLavender,2,429,93.29,10,18,5,224.9,38.5\nLavender,3,430,92.41,9.5,16,8,224.7,39.1\nLavender,4,427,90.13,9,17,7,224.6,40.8\nLavender,5,428,89.46,10.5,12,6,224.5,39.9\nLavender,6,431,92.46,9,10,9,224.2,38.1\nLavender,7,429,90.89,10,18,5,224.1,37.6\nLavender,8,428,93.49,9,22,6,224.8,39.4\nLavender,9,431,94.15,9,20,5,224.8,41.2\nLavender,10,430,90.56,9.5,18,8,224.8,41.1\nControl,1,430,98.75,10,26,6,219.2,37.6\nControl,2,431,101.34,8,17,5,219.3,34.6\nControl,3,432,99.64,9,17,8,219.6,35.5\nControl,4,434,98.12,8.5,19,7,219.5,36.4\nControl,5,428,97.46,8.5,22,6,219.7,35.9\nControl,6,429,100.76,9,17,5,219.4,38.0\nControl,7,427,97.64,9,16,6,219.2,33.4\nControl,8,430,102.84,10,18,6,219.3,35.0\nControl,9,431,99.46,10.5,18,7,219.0,36.6\nControl,10,429,98.53,12,19,8,219.2,37.9\n",
"stmt": "Wheat field experiment: four seed treatments (rosemary, sage, lavender essential oil and control), ten observations per treatment (rows Replicate 1 to 10), analysed as a completely randomized one-factor design. Response: Grain yield (kg/da).",
"roles": {
"Treatment": "fac",
"Replicate": "ign",
"PN": "ign",
"PHH_cm": "ign",
"SL_cm": "ign",
"SGN": "ign",
"SGY": "ign",
"GY_kg_per_da": "resp",
"TGW_g": "ign"
}
},
"rcbd_TGW_g": {
"file": "Oguz et al. 2023 \u00b7 wheat seed priming \u00b7 Thousand-grain weight (g)",
"csv": "Treatment,Replicate,PN,PHH_cm,SL_cm,SGN,SGY,GY_kg_per_da,TGW_g\nRosemary,1,446,85.28,7,21,7,256.6,42.3\nRosemary,2,445,81.21,9.5,21,8,256.5,43.2\nRosemary,3,447,86.42,10,19,6,256.4,41.5\nRosemary,4,445,82.71,10,12,5,256.3,42.9\nRosemary,5,448,88.34,9,18,9,256.7,44.5\nRosemary,6,446,80.46,8,23,10,256.8,45.6\nRosemary,7,444,87.31,9,17,8,256.9,43.4\nRosemary,8,443,84.76,10.5,19,7,256.2,41.6\nRosemary,9,448,85.94,10.5,14,9,256.1,44.2\nRosemary,10,444,86.34,9.5,15,6,256.7,43.8\nSage,1,432,81.33,9,14,8,234.4,40.2\nSage,2,431,79.12,9,25,9,234.3,40.3\nSage,3,430,81.91,10,20,8,234.5,41.5\nSage,4,433,82.13,10.5,24,9,234.4,39.5\nSage,5,434,83.46,9.5,21,9,234.6,38.4\nSage,6,435,80.46,8,31,8,234.7,42.1\nSage,7,430,79.37,9.5,18,9,234.2,40.5\nSage,8,431,79.16,9,21,10,234.0,41.0\nSage,9,431,81.08,8.5,13,8,234.1,37.9\nSage,10,430,79.91,8,20,8,234.4,40.0\nLavender,1,428,91.81,10,18,6,224.8,40.1\nLavender,2,429,93.29,10,18,5,224.9,38.5\nLavender,3,430,92.41,9.5,16,8,224.7,39.1\nLavender,4,427,90.13,9,17,7,224.6,40.8\nLavender,5,428,89.46,10.5,12,6,224.5,39.9\nLavender,6,431,92.46,9,10,9,224.2,38.1\nLavender,7,429,90.89,10,18,5,224.1,37.6\nLavender,8,428,93.49,9,22,6,224.8,39.4\nLavender,9,431,94.15,9,20,5,224.8,41.2\nLavender,10,430,90.56,9.5,18,8,224.8,41.1\nControl,1,430,98.75,10,26,6,219.2,37.6\nControl,2,431,101.34,8,17,5,219.3,34.6\nControl,3,432,99.64,9,17,8,219.6,35.5\nControl,4,434,98.12,8.5,19,7,219.5,36.4\nControl,5,428,97.46,8.5,22,6,219.7,35.9\nControl,6,429,100.76,9,17,5,219.4,38.0\nControl,7,427,97.64,9,16,6,219.2,33.4\nControl,8,430,102.84,10,18,6,219.3,35.0\nControl,9,431,99.46,10.5,18,7,219.0,36.6\nControl,10,429,98.53,12,19,8,219.2,37.9\n",
"stmt": "Wheat field experiment: four seed treatments (rosemary, sage, lavender essential oil and control), ten observations per treatment (rows Replicate 1 to 10), analysed as a completely randomized one-factor design. Response: Thousand-grain weight (g).",
"roles": {
"Treatment": "fac",
"Replicate": "ign",
"PN": "ign",
"PHH_cm": "ign",
"SL_cm": "ign",
"SGN": "ign",
"SGY": "ign",
"GY_kg_per_da": "ign",
"TGW_g": "resp"
}
},
"rcbd_GY_block": {
"file": "Oguz et al. 2023 \u00b7 wheat seed priming \u00b7 grain yield, Replicate as block",
"csv": "Treatment,Replicate,PN,PHH_cm,SL_cm,SGN,SGY,GY_kg_per_da,TGW_g\nRosemary,1,446,85.28,7,21,7,256.6,42.3\nRosemary,2,445,81.21,9.5,21,8,256.5,43.2\nRosemary,3,447,86.42,10,19,6,256.4,41.5\nRosemary,4,445,82.71,10,12,5,256.3,42.9\nRosemary,5,448,88.34,9,18,9,256.7,44.5\nRosemary,6,446,80.46,8,23,10,256.8,45.6\nRosemary,7,444,87.31,9,17,8,256.9,43.4\nRosemary,8,443,84.76,10.5,19,7,256.2,41.6\nRosemary,9,448,85.94,10.5,14,9,256.1,44.2\nRosemary,10,444,86.34,9.5,15,6,256.7,43.8\nSage,1,432,81.33,9,14,8,234.4,40.2\nSage,2,431,79.12,9,25,9,234.3,40.3\nSage,3,430,81.91,10,20,8,234.5,41.5\nSage,4,433,82.13,10.5,24,9,234.4,39.5\nSage,5,434,83.46,9.5,21,9,234.6,38.4\nSage,6,435,80.46,8,31,8,234.7,42.1\nSage,7,430,79.37,9.5,18,9,234.2,40.5\nSage,8,431,79.16,9,21,10,234.0,41.0\nSage,9,431,81.08,8.5,13,8,234.1,37.9\nSage,10,430,79.91,8,20,8,234.4,40.0\nLavender,1,428,91.81,10,18,6,224.8,40.1\nLavender,2,429,93.29,10,18,5,224.9,38.5\nLavender,3,430,92.41,9.5,16,8,224.7,39.1\nLavender,4,427,90.13,9,17,7,224.6,40.8\nLavender,5,428,89.46,10.5,12,6,224.5,39.9\nLavender,6,431,92.46,9,10,9,224.2,38.1\nLavender,7,429,90.89,10,18,5,224.1,37.6\nLavender,8,428,93.49,9,22,6,224.8,39.4\nLavender,9,431,94.15,9,20,5,224.8,41.2\nLavender,10,430,90.56,9.5,18,8,224.8,41.1\nControl,1,430,98.75,10,26,6,219.2,37.6\nControl,2,431,101.34,8,17,5,219.3,34.6\nControl,3,432,99.64,9,17,8,219.6,35.5\nControl,4,434,98.12,8.5,19,7,219.5,36.4\nControl,5,428,97.46,8.5,22,6,219.7,35.9\nControl,6,429,100.76,9,17,5,219.4,38.0\nControl,7,427,97.64,9,16,6,219.2,33.4\nControl,8,430,102.84,10,18,6,219.3,35.0\nControl,9,431,99.46,10.5,18,7,219.0,36.6\nControl,10,429,98.53,12,19,8,219.2,37.9\n",
"stmt": "Same data analysed as a randomized block design with the Replicate column (1 to 10) as blocks. Response: grain yield in kg/da.",
"roles": {
"Treatment": "fac",
"Replicate": "blk",
"PN": "ign",
"PHH_cm": "ign",
"SL_cm": "ign",
"SGN": "ign",
"SGY": "ign",
"GY_kg_per_da": "resp",
"TGW_g": "ign"
}
},
"rcbd": {
"file": "Oguz et al. 2023 \u00b7 wheat seed priming data",
"csv": "Treatment,Replicate,PN,PHH_cm,SL_cm,SGN,SGY,GY_kg_per_da,TGW_g\nRosemary,1,446,85.28,7,21,7,256.6,42.3\nRosemary,2,445,81.21,9.5,21,8,256.5,43.2\nRosemary,3,447,86.42,10,19,6,256.4,41.5\nRosemary,4,445,82.71,10,12,5,256.3,42.9\nRosemary,5,448,88.34,9,18,9,256.7,44.5\nRosemary,6,446,80.46,8,23,10,256.8,45.6\nRosemary,7,444,87.31,9,17,8,256.9,43.4\nRosemary,8,443,84.76,10.5,19,7,256.2,41.6\nRosemary,9,448,85.94,10.5,14,9,256.1,44.2\nRosemary,10,444,86.34,9.5,15,6,256.7,43.8\nSage,1,432,81.33,9,14,8,234.4,40.2\nSage,2,431,79.12,9,25,9,234.3,40.3\nSage,3,430,81.91,10,20,8,234.5,41.5\nSage,4,433,82.13,10.5,24,9,234.4,39.5\nSage,5,434,83.46,9.5,21,9,234.6,38.4\nSage,6,435,80.46,8,31,8,234.7,42.1\nSage,7,430,79.37,9.5,18,9,234.2,40.5\nSage,8,431,79.16,9,21,10,234.0,41.0\nSage,9,431,81.08,8.5,13,8,234.1,37.9\nSage,10,430,79.91,8,20,8,234.4,40.0\nLavender,1,428,91.81,10,18,6,224.8,40.1\nLavender,2,429,93.29,10,18,5,224.9,38.5\nLavender,3,430,92.41,9.5,16,8,224.7,39.1\nLavender,4,427,90.13,9,17,7,224.6,40.8\nLavender,5,428,89.46,10.5,12,6,224.5,39.9\nLavender,6,431,92.46,9,10,9,224.2,38.1\nLavender,7,429,90.89,10,18,5,224.1,37.6\nLavender,8,428,93.49,9,22,6,224.8,39.4\nLavender,9,431,94.15,9,20,5,224.8,41.2\nLavender,10,430,90.56,9.5,18,8,224.8,41.1\nControl,1,430,98.75,10,26,6,219.2,37.6\nControl,2,431,101.34,8,17,5,219.3,34.6\nControl,3,432,99.64,9,17,8,219.6,35.5\nControl,4,434,98.12,8.5,19,7,219.5,36.4\nControl,5,428,97.46,8.5,22,6,219.7,35.9\nControl,6,429,100.76,9,17,5,219.4,38.0\nControl,7,427,97.64,9,16,6,219.2,33.4\nControl,8,430,102.84,10,18,6,219.3,35.0\nControl,9,431,99.46,10.5,18,7,219.0,36.6\nControl,10,429,98.53,12,19,8,219.2,37.9\n",
"roles": {}
},
"aqua_fish": {
"file": "Villanueva et al. 2022 \u00b7 aquaponics 2^3 \u00b7 Nile tilapia length",
"csv": "Run,pH,Temp_fish_tank_C,Temp_grow_bed_C,Tilapia_length_cm,Lettuce_height_cm\n1,6.5,27,24,4.0,5.5\n2,7.0,27,24,4.6,5.7\n3,6.5,30,24,4.5,5.7\n4,7.0,30,24,4.8,5.7\n5,6.5,27,27,4.5,5.5\n6,7.0,27,27,4.8,5.7\n7,6.5,30,27,4.8,5.6\n8,7.0,30,27,4.8,5.7\n9,6.5,27,24,4.0,5.6\n10,7.0,27,24,4.4,5.7\n11,6.5,30,24,4.4,5.7\n12,7.0,30,24,4.7,5.7\n13,6.5,27,27,4.8,5.5\n14,7.0,27,27,4.9,5.6\n15,6.5,30,27,4.5,5.6\n16,7.0,30,27,5.0,5.7\n",
"stmt": "2^3 full factorial with two replicates (16 runs, one run per week): pH level (6.5, 7.0), temperature in the fish tank (27, 30 C) and temperature in the grow bed (24, 27 C). Response: length of Nile tilapia in cm at the end of each week. Run is the week order.",
"roles": {
"Run": "ord",
"pH": "fac",
"Temp_fish_tank_C": "fac",
"Temp_grow_bed_C": "fac",
"Tilapia_length_cm": "resp",
"Lettuce_height_cm": "ign"
}
},
"aqua_lettuce": {
"file": "Villanueva et al. 2022 \u00b7 aquaponics 2^3 \u00b7 Romaine lettuce height",
"csv": "Run,pH,Temp_fish_tank_C,Temp_grow_bed_C,Tilapia_length_cm,Lettuce_height_cm\n1,6.5,27,24,4.0,5.5\n2,7.0,27,24,4.6,5.7\n3,6.5,30,24,4.5,5.7\n4,7.0,30,24,4.8,5.7\n5,6.5,27,27,4.5,5.5\n6,7.0,27,27,4.8,5.7\n7,6.5,30,27,4.8,5.6\n8,7.0,30,27,4.8,5.7\n9,6.5,27,24,4.0,5.6\n10,7.0,27,24,4.4,5.7\n11,6.5,30,24,4.4,5.7\n12,7.0,30,24,4.7,5.7\n13,6.5,27,27,4.8,5.5\n14,7.0,27,27,4.9,5.6\n15,6.5,30,27,4.5,5.6\n16,7.0,30,27,5.0,5.7\n",
"stmt": "2^3 full factorial with two replicates (16 runs, one run per week): pH level (6.5, 7.0), temperature in the fish tank (27, 30 C) and temperature in the grow bed (24, 27 C). Response: height of Romaine lettuce in cm at the end of each week. Run is the week order.",
"roles": {
"Run": "ord",
"pH": "fac",
"Temp_fish_tank_C": "fac",
"Temp_grow_bed_C": "fac",
"Tilapia_length_cm": "ign",
"Lettuce_height_cm": "resp"
}
},
"aqua": {
"file": "Villanueva et al. 2022 \u00b7 aquaponics data (Tables 3 and 4)",
"csv": "Run,pH,Temp_fish_tank_C,Temp_grow_bed_C,Tilapia_length_cm,Lettuce_height_cm\n1,6.5,27,24,4.0,5.5\n2,7.0,27,24,4.6,5.7\n3,6.5,30,24,4.5,5.7\n4,7.0,30,24,4.8,5.7\n5,6.5,27,27,4.5,5.5\n6,7.0,27,27,4.8,5.7\n7,6.5,30,27,4.8,5.6\n8,7.0,30,27,4.8,5.7\n9,6.5,27,24,4.0,5.6\n10,7.0,27,24,4.4,5.7\n11,6.5,30,24,4.4,5.7\n12,7.0,30,24,4.7,5.7\n13,6.5,27,27,4.8,5.5\n14,7.0,27,27,4.9,5.6\n15,6.5,30,27,4.5,5.6\n16,7.0,30,27,5.0,5.7\n",
"roles": {}
},
"ant_pbd": {
"file": "Huang et al. 2022 \u00b7 Table 2 Plackett-Burman design",
"csv": "Run,A_pectinase_dosage,B_enzymatic_time,C_ultrasonic_time,D_ultrasonic_power,E_ethanol,F_liquid_solid_ratio,Yield_mg_g\n1,-1,-1,-1,1,1,1,12.53\n2,1,1,1,-1,1,1,18.15\n3,-1,1,1,1,-1,1,19.23\n4,-1,1,1,-1,1,-1,11.30\n5,1,1,-1,1,-1,-1,18.67\n6,1,-1,1,-1,-1,-1,15.67\n7,-1,-1,1,1,1,-1,18.84\n8,-1,1,-1,-1,-1,1,7.24\n9,-1,-1,-1,-1,-1,-1,6.94\n10,1,-1,-1,-1,1,1,12.17\n11,1,1,-1,1,1,-1,15.11\n12,1,-1,1,1,-1,1,22.36\n",
"stmt": "Plackett-Burman screening design: 12 runs, six factors at two levels (-1, +1): pectinase dosage A, enzymatic time B, ultrasonic time C, ultrasonic power D, ethanol concentration E and liquid-solid ratio F. Response: flavonoid extraction yield in mg/g. Unreplicated; main effects only.",
"roles": {
"Run": "ign",
"A_pectinase_dosage": "fac",
"B_enzymatic_time": "fac",
"C_ultrasonic_time": "fac",
"D_ultrasonic_power": "fac",
"E_ethanol": "fac",
"F_liquid_solid_ratio": "fac",
"Yield_mg_g": "resp"
}
},
"ant_bbd": {
"file": "Huang et al. 2022 \u00b7 Table 3 Box-Behnken design",
"csv": "Run,X1_pectinase_dosage,X2_ultrasonic_power,X3_ultrasonic_time,Yield_mg_g\n1,1,1,0,18.28\n2,0,0,0,21.11\n3,0,1,1,19.84\n4,-1,1,0,16.85\n5,1,0,-1,19.15\n6,-1,-1,0,14.01\n7,-1,0,1,19.20\n8,0,1,-1,19.18\n9,0,0,0,21.35\n10,-1,0,-1,16.12\n11,0,0,0,21.51\n12,1,-1,0,15.01\n13,0,-1,1,18.42\n14,0,0,0,21.01\n15,0,-1,-1,14.23\n16,0,0,0,20.56\n17,1,0,1,19.51\n",
"roles": {}
},
"rcbd_means": {
"file": "Oguz et al. 2023 \u00b7 Table 2 means",
"csv": "Essential_oil,Plants_per_m2,Plant_height_cm,Spike_length_cm,Grains_per_spike,Spike_grain_yield_g,Grain_yield_kg_da,Thousand_grain_weight_g\nRosemary,445,84.87,9.30,16.90,7.50,256.52,43.30\nSage,431,80.79,9.10,17.90,8.60,234.36,40.14\nLavender,429,91.86,9.55,18.90,6.50,224.62,39.58\nControl,430,99.45,9.45,20.70,6.40,219.34,36.09\n",
"roles": {}
},
"tef": {
"file": "Tekle et al. 2024 \u00b7 tef split plot \u00b7 grain yield (S1 Data)",
"csv": "Year,Block,Whole_plot_ID,Moisture_depletion_percent,Rice_husk_kg_ha,Grain_yield_kg_ha\n2021,1,2021_B1_W20,20,0,3151\n2021,1,2021_B1_W20,20,291,2426\n2021,1,2021_B1_W20,20,582,2866\n2021,1,2021_B1_W20,20,873,2477\n2021,1,2021_B1_W35,35,0,2112\n2021,1,2021_B1_W35,35,291,2152\n2021,1,2021_B1_W35,35,582,2420\n2021,1,2021_B1_W35,35,873,2167\n2021,1,2021_B1_W55,55,0,2237\n2021,1,2021_B1_W55,55,291,2600\n2021,1,2021_B1_W55,55,582,2592\n2021,1,2021_B1_W55,55,873,2903\n2021,1,2021_B1_W75,75,0,2278\n2021,1,2021_B1_W75,75,291,2487\n2021,1,2021_B1_W75,75,582,2306\n2021,1,2021_B1_W75,75,873,2344\n2021,2,2021_B2_W20,20,0,2883\n2021,2,2021_B2_W20,20,291,2689\n2021,2,2021_B2_W20,20,582,2659\n2021,2,2021_B2_W20,20,873,2133\n2021,2,2021_B2_W35,35,0,2367\n2021,2,2021_B2_W35,35,291,2432\n2021,2,2021_B2_W35,35,582,3060\n2021,2,2021_B2_W35,35,873,2507\n2021,2,2021_B2_W55,55,0,2577\n2021,2,2021_B2_W55,55,291,3255\n2021,2,2021_B2_W55,55,582,2155\n2021,2,2021_B2_W55,55,873,1731\n2021,2,2021_B2_W75,75,0,2228\n2021,2,2021_B2_W75,75,291,2260\n2021,2,2021_B2_W75,75,582,2080\n2021,2,2021_B2_W75,75,873,2708\n2021,3,2021_B3_W20,20,0,2312\n2021,3,2021_B3_W20,20,291,2348\n2021,3,2021_B3_W20,20,582,2201\n2021,3,2021_B3_W20,20,873,2354\n2021,3,2021_B3_W35,35,0,1738\n2021,3,2021_B3_W35,35,291,2241\n2021,3,2021_B3_W35,35,582,2260\n2021,3,2021_B3_W35,35,873,2880\n2021,3,2021_B3_W55,55,0,2140\n2021,3,2021_B3_W55,55,291,2272\n2021,3,2021_B3_W55,55,582,2398\n2021,3,2021_B3_W55,55,873,2541\n2021,3,2021_B3_W75,75,0,2011\n2021,3,2021_B3_W75,75,291,2028\n2021,3,2021_B3_W75,75,582,2892\n2021,3,2021_B3_W75,75,873,1807\n2021,4,2021_B4_W20,20,0,2178\n2021,4,2021_B4_W20,20,291,2498\n2021,4,2021_B4_W20,20,582,1953\n2021,4,2021_B4_W20,20,873,2242\n2021,4,2021_B4_W35,35,0,2416\n2021,4,2021_B4_W35,35,291,2215\n2021,4,2021_B4_W35,35,582,2000\n2021,4,2021_B4_W35,35,873,2121\n2021,4,2021_B4_W55,55,0,2608\n2021,4,2021_B4_W55,55,291,2338\n2021,4,2021_B4_W55,55,582,2135\n2021,4,2021_B4_W55,55,873,2623\n2021,4,2021_B4_W75,75,0,2233\n2021,4,2021_B4_W75,75,291,2127\n2021,4,2021_B4_W75,75,582,2430\n2021,4,2021_B4_W75,75,873,2248\n2022,1,2022_B1_W20,20,0,1266.5925531914895\n2022,1,2022_B1_W20,20,291,1251.755319148936\n2022,1,2022_B1_W20,20,582,1237.042553191489\n2022,1,2022_B1_W20,20,873,1311.7734042553193\n2022,1,2022_B1_W35,35,0,1303.5670212765958\n2022,1,2022_B1_W35,35,291,988.3212765957448\n2022,1,2022_B1_W35,35,582,1350.872340425532\n2022,1,2022_B1_W35,35,873,1204.9606382978725\n2022,1,2022_B1_W55,55,0,1181.736170212766\n2022,1,2022_B1_W55,55,291,965.7627659574468\n2022,1,2022_B1_W55,55,582,796.490425531915\n2022,1,2022_B1_W55,55,873,1369.5446808510635\n2022,1,2022_B1_W75,75,0,968.0702127659574\n2022,1,2022_B1_W75,75,291,1091.6234042553192\n2022,1,2022_B1_W75,75,582,1041.521276595745\n2022,1,2022_B1_W75,75,873,797.8351063829787\n2022,2,2022_B2_W20,20,0,1135.0446808510635\n2022,2,2022_B2_W20,20,291,947.1308510638298\n2022,2,2022_B2_W20,20,582,952.105319148936\n2022,2,2022_B2_W20,20,873,968.2829787234044\n2022,2,2022_B2_W35,35,0,1223.4372340425534\n2022,2,2022_B2_W35,35,291,1106.5606382978724\n2022,2,2022_B2_W35,35,582,1152.4255319148936\n2022,2,2022_B2_W35,35,873,1228.59255319149\n2022,2,2022_B2_W55,55,0,969\n2022,2,2022_B2_W55,55,291,1211.3829787234042\n2022,2,2022_B2_W55,55,582,812.2351063829788\n2022,2,2022_B2_W55,55,873,884.4074468085106\n2022,2,2022_B2_W75,75,0,1071.7606382978724\n2022,2,2022_B2_W75,75,291,826.3734042553192\n2022,2,2022_B2_W75,75,582,965.436170212766\n2022,2,2022_B2_W75,75,873,1220.9925531914894\n2022,3,2022_B3_W20,20,0,1030.7106382978725\n2022,3,2022_B3_W20,20,291,1065.0914893617023\n2022,3,2022_B3_W20,20,582,982.8734042553192\n2022,3,2022_B3_W20,20,873,917.0372340425532\n2022,3,2022_B3_W35,35,0,1194.6148936170212\n2022,3,2022_B3_W35,35,291,1057.8521276595743\n2022,3,2022_B3_W35,35,582,1054.957446808511\n2022,3,2022_B3_W35,35,873,1084.962765957447\n2022,3,2022_B3_W55,55,0,1299.521276595745\n2022,3,2022_B3_W55,55,291,1641.4691489361703\n2022,3,2022_B3_W55,55,582,1210.0180851063828\n2022,3,2022_B3_W55,55,873,1121.2393617021278\n2022,3,2022_B3_W75,75,0,1326.0914893617023\n2022,3,2022_B3_W75,75,291,1304.478723404255\n2022,3,2022_B3_W75,75,582,1617.622340425532\n2022,3,2022_B3_W75,75,873,1330.9510638297872\n2022,4,2022_B4_W20,20,0,1309.6106382978724\n2022,4,2022_B4_W20,20,291,1286.027659574468\n2022,4,2022_B4_W20,20,582,1536.6531914893617\n2022,4,2022_B4_W20,20,873,1634.9\n2022,4,2022_B4_W35,35,0,1230.0063829787234\n2022,4,2022_B4_W35,35,291,1279.922340425532\n2022,4,2022_B4_W35,35,582,1282.226595744681\n2022,4,2022_B4_W35,35,873,1206.659574468085\n2022,4,2022_B4_W55,55,0,1148.5787234042557\n2022,4,2022_B4_W55,55,291,1784.0553191489362\n2022,4,2022_B4_W55,55,582,1430.3531914893615\n2022,4,2022_B4_W55,55,873,1819.3159574468084\n2022,4,2022_B4_W75,75,0,1340.594680851064\n2022,4,2022_B4_W75,75,291,1136.6563829787233\n2022,4,2022_B4_W75,75,582,1343.6712765957443\n2022,4,2022_B4_W75,75,873,1332.5031914893616\n",
"stmt": "Split-plot field experiment over two years (2021, 2022) in randomized blocks (4 blocks per year). Soil moisture depletion (20, 35, 55, 75 percent) is on the whole plots and carbonized rice husk (0, 291, 582, 873 kg/ha) on the subplots. Response: grain yield in kg/ha.",
"roles": {}
},
"tef_means": {
"file": "Tekle et al. 2024 \u00b7 Table 7 grain yield cell means",
"csv": "Moisture_depletion_percent,Rice_husk_kg_ha,Grain_yield_2021,Grain_yield_2022,Grain_yield_combined\n20,0,2631.0,1185.5,1908.2\n20,291,2490.3,1137.5,1813.9\n20,582,2419.8,1177.2,1798.5\n20,873,2301.5,1208.0,1754.7\n35,0,2158.3,1237.9,1698.1\n35,291,2260.0,1108.2,1684.1\n35,582,2435.0,1210.1,1822.6\n35,873,2418.8,1181.3,1800.0\n55,0,2390.5,1149.7,1770.1\n55,291,2616.3,1400.7,2008.5\n55,582,2320.0,1062.3,1691.1\n55,873,2449.5,1298.6,1874.1\n75,0,2187.5,1176.7,1682.1\n75,291,2225.5,1089.8,1657.6\n75,582,2427.0,1242.1,1834.5\n75,873,2276.8,1170.6,1723.7\n",
"roles": {}
}
};
