---
permalink: /
title: ""
excerpt: "About me"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---


Short Bio
===
I received my Ph.D. degree from [Hong Kong University of Science and Technology](https://hkust.edu.hk/), supervised by Prof. [Jing Tang](https://scholar.google.com/citations?hl=zh-CN&user=0S4cpyoAAAAJ). My research is driven by a simple belief: **making intelligence orders of magnitude faster and cheaper unlocks fundamentally new forms of intelligence**. By advancing **efficient & powerful generative models** across images, video, and language, I aim to break the compute barrier and bring **instantaneous, affordable, and powerful intelligence** to humanity—making **real-time multimodal creation, reasoning, and world simulation** an everyday utility rather than a computational privilege.

<!-- I received my Ph.D. degree from [Hong Kong University of Science and Technology](https://hkust.edu.hk/), supervised by Prof. [Jing Tang](https://scholar.google.com/citations?hl=zh-CN&user=0S4cpyoAAAAJ). My research interests are developing **Efficient and Powerful Generative Models**, and building **Few-Step Text-to-Image/Video Diffusion Models** for high-quality and real-time generation. -->

Academic Service: reviewer for ICML, ICLR, NeurIPS, CVPR, ICCV, etc.

<!-- > I am expecting to graduate in June 2026 and am actively seeking opportunities. If you are interested in discussing potential opportunities, please don't hesitate to reach out. -->

<!-- > If you're interested in collaborating or exploring potential research opportunities, please don't hesitate to reach out (带带哥们).  -->


News
===
- **<font style = "color:#FF8000">[12/2026]</font>** Three papers (including one first author paper, <a href="https://luo-yihong.github.io/VA-TDM/">VA-TDM</a>) are accepted to ***ICLR 2027***🎉🎉🎉
- **<font style = "color:#FF8000">[11/2026]</font>** We release <a href="https://luo-yihong.github.io/iTDM/">iTDM</a>, a principled forward diffusion RL method for both online and offline setup that eliminates the **behavior–policy mismatch and baseline-induced drift** in existing forward diffusion RL methods. **iTDM converges nearly 3× faster on challenging GenEval2**.
- **<font style = "color:#FF8000">[11/2026]</font>** We release <a href="https://luo-yihong.github.io/VA-TDM/">VA-TDM</a>, built on Velocity Adversarial Distillation (VAD) to **unify score distillation, Fisher-based matching, and moment matching** for few-step diffusion models. **VA-TDM achieves SOTA 4-step generation and scales effectively to 33B MiniMax-H3**.
- **<font style = "color:#FF8000">[05/2026]</font>** Our <a href="https://arxiv.org/abs/2603.07700">TDM-R1</a> is accepted to ***ICML 2026***🎉🎉🎉. 
- **<font style = "color:#FF8000">[04/2026]</font>** One co-first author paper, <a href="https://arxiv.org/abs/2512.06356">DART</a>, is accepted to ***SIGIR 2026***🎉🎉🎉
- **<font style = "color:#FF8000">[03/2026]</font>** We release <a href="https://arxiv.org/abs/2603.07700">TDM-R1</a>, ***the first RL framework for few-step diffusion models with non-differentiable rewards on scales***.
- **<font style = "color:#FF8000">[01/2026]</font>** One first author paper, <a href="https://arxiv.org/abs/2510.08425">DGPO</a>, is accepted to ***ICLR 2026***🎉🎉🎉
- **<font style = "color:#FF8000">[10/2025]</font>** We release <a href="https://arxiv.org/abs/2510.08425">DGPO</a>, a novel online RL algorithm for enhancing Diffusion Models. **DGPO trains around 20 times faster than prior SOTA and achieves superior performance on both in-domain and out-of-domain reward metrics**.
- **<font style = "color:#FF8000">[09/2025]</font>** Two first author papers are accepted to ***NeurIPS 2025***🎉🎉🎉
- **<font style = "color:#FF8000">[06/2025]</font>** Two first author papers are accepted to ***ICCV 2025***🎉🎉🎉: 1) <a href="https://tdm-t2x.github.io/">TDM</a> -- SOTA few-step text-to-image generation, making few-step student better than its teacher; 2) <a href="https://arxiv.org/abs/2503.06652">JDM</a> -- the first algorithm that can add additional control *unknown to teacher* to one-step student.
- **<font style = "color:#FF8000">[06/2025]</font>** We release <a href="https://arxiv.org/abs/2506.19741">NCT</a>, a novel approach for adding new controls to one-step generator directly. **NCT is the first algorithm that enables adding controls to one-step generator without relying on diffusion distillation or images**.
- **<font style = "color:#FF8000">[04/2025]</font>** Delivered an invited talk at ByteDance about Efficient Post-Training of Diffusion Models (Diffusion Distillation and RLHF). 
- **<font style = "color:#FF8000">[03/2025]</font>** We release <a href="https://arxiv.org/abs/2503.13070">R0</a>, a novel conditional generation approach via regularized reward maximization. **R0 is the first RLHF algorithm that enables post-training diffusion to few-step text-to-image generator without relying on diffusion distillation or images**.
- **<font style = "color:#FF8000">[03/2025]</font>** We release <a href="https://tdm-t2x.github.io/">TDM</a>, unifying the trajectory distillation and distribution matching. TDM can distill pre-trained DMs to a few-step generator with better performance with extremely low cost. In particular, TDM distills PixArt to a 4-step generator with **2 A800 hours and outperforms teacher regarding real user preference**.
- **<font style = "color:#FF8000">[03/2025]</font>** We release <a href="https://arxiv.org/abs/2503.06652">JDM</a>, a method can add additional control *unknown to teacher* to one-step student. Moreover, JDM decouples the condition learning and fidelity learning, enabling improved usage of classifier-free guidance (CFG) and seamless integration of **human feedback learning** (HFL).
- **<font style = "color:#FF8000">[01/2025]</font>** Two first/co-first author papers are accepted to ***ICLR 2025***.


Publications
===

My publications are organized into three categories:

1. [Generative Models and Continuous Diffusion Language Models](#generative-models)
2. [LLM & Agents](#llm-agents)
3. [Structured Data & Graphs](#structured-data-graphs)

(<em><sup>*</sup> denotes co-first authors</em>)

<h2 id="generative-models">Generative Models and Continuous Diffusion Language Models</h2>

<strong><font style="color:#1f57b8">iTDM: Reinforcing Diffusion Models by Instantaneous Trajectory Distribution Matching
</font></strong><br />
**Yihong Luo** <br />
Preprint 2026 <br />
[[Paper]](https://arxiv.org/abs/2611.30986) <br />

<strong><font style="color:#1f57b8">VA-TDM: A Unified View for Improving Few-Step Diffusion Models by Velocity Adversarial Distillation
</font></strong><br />
**Yihong Luo**, Tianyu Pang, Tianyang Hu <br />
ICLR 2027 <br />
[[Paper]](https://arxiv.org/abs/2611.06796) <br />

<strong><font style="color:#1f57b8">Understanding and Enabling Score Distillation in Continuous Diffusion Language Models
</font></strong><br />
Hao Jiang, Yujian Chen, Ruixi Chen, **Yihong Luo**, Guang Cheng, Weijian Luo, Tianyang Hu <br />
ICLR 2027 <br />

<strong><font style="color:#1f57b8">TDM-R1: Reinforcing Few-Step Diffusion Models with Non-Differentiable Reward
</font></strong><br />
**Yihong Luo**, Tianyang Hu, Weijian Luo, Jing Tang <br />
ICML 2026 <br />
[[Paper]](https://arxiv.org/abs/2603.07700) <br />

<strong><font style="color:#1f57b8">Reinforcing Diffusion Models by Direct Group Preference Optimization
</font></strong><br />
**Yihong Luo**, Tianyang Hu, Jing Tang <br />
ICLR 2026 <br />
[[Paper]](https://arxiv.org/abs/2510.08425) <br />

<strong><font style="color:#1f57b8">Noise Consistency Training: A Native Approach for One-Step Generator in Learning Additional Controls
</font></strong><br />
**Yihong Luo**, Shuchen Xue, Tianyang Hu, Jing Tang <br />
NeurIPS 2025 <br />
[[Paper]](https://arxiv.org/abs/2506.19741) <br />

<strong><font style="color:#1f57b8">Reward-Instruct: A Reward-Centric Approach to Fast Photo-Realistic Image Generation
</font></strong><br />
**Yihong Luo**, Tianyang Hu, Weijian Luo, Kenji Kawaguchi, Jing Tang <br />
NeurIPS 2025 <br />
[[Paper]](https://arxiv.org/abs/2503.13070) <br />

<strong><font style="color:#1f57b8">Learning Few-Step Diffusion Models by Trajectory Distribution Matching
</font></strong><br />
**Yihong Luo**, Tianyang Hu, Jiacheng Sun, Yujun Cai, Jing Tang <br />
ICCV 2025 <br />
[[Paper]](https://arxiv.org/abs/2503.06674) <br />

<strong><font style="color:#1f57b8">Adding Additional Control to One-Step Diffusion with Joint Distribution Matching
</font></strong><br />
**Yihong Luo**, Tianyang Hu, Yifan Song, Jiacheng Sun, Zhenguo Li, Jing Tang <br />
ICCV 2025 <br />
[[Paper]](https://arxiv.org/abs/2503.06652) <br />

<strong><font style="color:#1f57b8">You Only Sample Once: Taming One-Step Text-to-Image Synthesis by Self-Cooperative Diffusion GANs</font></strong><br />
**Yihong Luo**, Xiaolong Chen, Xinghua Qu, Tianyang Hu, Jing Tang <br />
ICLR 2025 <br />
[[Paper]](https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9VfuwdsAAAAJ&citation_for_view=9VfuwdsAAAAJ:IjCSPb-OGe4C) <br />

<strong><font style="color:#1f57b8">Energy-Calibrated VAE with Test Time Free Lunch</font></strong><br />
**Yihong Luo**, Siya Qiu, Xingjian Tao, Yujun Cai, Jing Tang <br />
ECCV 2024 <br />
[[Paper]](https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9VfuwdsAAAAJ&citation_for_view=9VfuwdsAAAAJ:2osOgNQ5qMEC) <br />

<strong><font style="color:#1f57b8">TO-FLOW: Efficient Continuous Normalizing Flows with Temporal Optimization adjoint with Moving Speed</font></strong><br />
Shian Du<sup>*</sup>, **Yihong Luo**<sup>*</sup>, Wei Chen<sup>*</sup>, Jian Xu, Delu Zeng <br />
CVPR 2022 <br />
[[Paper]](https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9VfuwdsAAAAJ&citation_for_view=9VfuwdsAAAAJ:qjMakFHDy7sC) <br />

<h2 id="llm-agents">LLM &amp; Agents</h2>

<strong><font style="color:#1f57b8">Reinforcing Memory-Based Search Agents via Retained-State Credit Assignment</font></strong><br />
Yifan Song, Zhicheng Yang, **Yihong Luo**, Jing Tang <br />
ICLR 2027 <br />
[[Paper]](https://arxiv.org/abs/2612.34425) [[Code]](https://github.com/yfsong00/MemCredit) [[Project]](https://luo-yihong.github.io/Messi/) <br />

<strong><font style="color:#1f57b8">EHRAG: Bridging Semantic Gaps in Lightweight GraphRAG via Hybrid Hypergraph Construction and Retrieval</font></strong><br />
Yifan Song, Xingjian Tao, Zhicheng Yang, **Yihong Luo**, Jing Tang <br />
Findings of ACL 2026 <br />
[[Paper]](https://aclanthology.org/2026.findings-acl.1233/) <br />

<strong><font style="color:#1f57b8">Mitigating Coordinate Prediction Bias from Positional Encoding Failures</font></strong><br />
Xingjian Tao, Yiwei Wang, Yujun Cai, **Yihong Luo**, Kai Han, Jing Tang <br />
Findings of ACL 2026 <br />
[[Paper]](https://aclanthology.org/2026.findings-acl.1034/) <br />

<h2 id="structured-data-graphs">Structured Data &amp; Graphs</h2>

<strong><font style="color:#1f57b8">Mitigating Structural Overfitting: A Distribution-Aware Rectification Framework for Missing Feature Imputation</font></strong><br />
Yifan Song<sup>*</sup>, Fenglin Yu<sup>*</sup>, **Yihong Luo**<sup>*</sup>, Xingjian Tao, Siya Qiu, Kai Han, Jing Tang <br />
SIGIR 2026 <br />
[[Paper]](https://arxiv.org/abs/2512.06356) <br />

<strong><font style="color:#1f57b8">Indexing Spatio-Temporal Maritime Trajectories for Route Prediction</font></strong><br />
Siya Qiu, **Yihong Luo**, Mauricio Collado, Qiong Luo, Jing Tang <br />
IEEE TKDE 2026 <br />
[[Paper]](https://doi.org/10.1109/TKDE.2026.3657211) <br />

<strong><font style="color:#1f57b8">Decoupled Graph Energy-based Model for Node Out-of-Distribution Detection on Heterophilic Graphs</font></strong><br />
Yuhan Chen<sup>*</sup>, **Yihong Luo**<sup>*</sup>, Yifan Song, Pengwen Dai, Jing Tang, and Xiaochun Cao <br />
ICLR 2025 <br />
[[Paper]](https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9VfuwdsAAAAJ&citation_for_view=9VfuwdsAAAAJ:Y0pCki6q_DkC) <br />

<strong><font style="color:#1f57b8">SteadySeg: Improving Maritime Trajectory Staging by Steadiness Recognition</font></strong><br />
Siya Qiu, **Yihong Luo**, Qiong Luo, Jing Tang <br />
Ocean Engineering (JCR Q1) <br />
[[Paper]](https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9VfuwdsAAAAJ&citation_for_view=9VfuwdsAAAAJ:Tyk-4Ss8FVUC) <br />

<strong><font style="color:#1f57b8">Fast Graph Sharpness-Aware Minimization for Enhancing and Accelerating Few-Shot Node Classification</font></strong><br />
**Yihong Luo**<sup>*</sup>, Yuhan Chen<sup>*</sup>, Siya Qiu, Yiwei Wang, Chen Zhang, Yan Zhou, Xiaochun Cao, Jing Tang <br />
NeurIPS 2024 <br />
[[Paper]](https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9VfuwdsAAAAJ&citation_for_view=9VfuwdsAAAAJ:zYLM7Y9cAGgC) <br />

<strong><font style="color:#1f57b8">LSGNN: Towards General Graph Neural Network in Node Classification by Local Similarity</font></strong><br />
Yuhan Chen<sup>*</sup>, **Yihong Luo**<sup>*</sup>, Jing Tang, Liang Yang, Siya Qiu, Chuan Wang, Xiaochun Cao <br />
IJCAI 2023 <br />
[[Paper]](https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9VfuwdsAAAAJ&citation_for_view=9VfuwdsAAAAJ:UeHWp8X0CEIC) <br />



Education
===
* 2022/02 --- 2026/06: **Ph.D.** in Data Science and Analytics, Hong Kong University of Science and Technology
<!-- * 2017/09 --- 2021/06: **B.Sc.** in Information Management and Information System, 	South China University of Technology -->

Experience
===
* <div>Diffusion RL Research Intern (Qingyun Intern), Tencent HY</div> 
* <div>Core contributor to diffusion distillation for Magic Layer, Canva</div> 
* <div>Diffusion Post-Training Research Intern, Huawei Noah's Ark Lab</div> 
* <div>Research Assistant, Hong Kong University of Science and Technology</div> 

---
<script>
document.write("Last modified at: "+document.lastModified+"" )
</script>

<a href="https://info.flagcounter.com/kdvh"><img src="https://s11.flagcounter.com/map/kdvh/size_s/txt_000000/border_CCCCCC/pageviews_1/viewers_0/flags_0/" alt="Flag Counter" border="0"></a>
