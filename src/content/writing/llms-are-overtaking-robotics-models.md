---
title: LLMs are learning to think. Robots still need to learn how to move.
description: A general-purpose LLM just beat every specialist robotics model on a major benchmark. What that does and doesn't mean for how robots get built.
date: 2026-12-12
note: start here
---

In September, researchers tested OpenAI's GPT-6 Astra on [RoboDojo](https://robodojo-benchmark.com/report/gpt-6-astra-eval), a benchmark of 42 robot manipulation tasks. Astra is a general-purpose multimodal LLM. It was never fine-tuned for robots.

It still ranked above every published robotics model on the simulation leaderboard.

So can LLMs replace specialist robotics models? Not yet. But I think the results point clearly at where robotics is heading: **the LLM becomes the robot's brain, and everything else becomes a tool it uses.**

## What happened

The researchers gave Astra three camera views and the robot's current position. At each step, the LLM chose where the gripper should go, and ordinary (non-learned) robotics software turned that into joint movements. No trained robotics model was involved.

Across 2,100 attempts, Astra scored **28.97**. The best published robotics model, DM0.5, scored 24.90. GPT-5.5, tested the same way, scored 1.13. That jump in one model generation is the part that stuck with me.

![RoboDojo benchmark scores: GPT-6 Astra at 28.97, ahead of every published robot policy](/writing/llms-robotics/fig2-leaderboard.jpg)

Two caveats. First, Astra only fully completed **22.48%** of its attempts. The benchmark score gives partial credit for each stage reached, while the success rate only counts whole tasks. So it was the best on the board, but nowhere near a reliable robot controller. Second, the LLMs got extra task descriptions that the robot policies didn't, which the researchers point out themselves.

## It isn't just one benchmark

NVIDIA's [RoboLab-120](https://research.nvidia.com/labs/srl/projects/robolab/leaderboard.html) leaderboard now ranks LLM agents and robot foundation models side by side. As of this week, the top two entries are LLM agents (**89.2%** and **86.0%** success). The best vision-language-action model (VLA) sits at **61.0%**.

The catch is speed. Those LLM agents take 12–38 seconds per step. The VLAs respond in 0.2–0.4 seconds. The LLM is already the better brain. It isn't yet a fast body.

## Where LLMs win, and where they don't

RoboDojo breaks results into capability areas, and the split is clean. LLMs do well on unfamiliar and open-ended tasks that need reasoning. Specialist models are still better at precise movement, at long tasks that need many steps in a row, and at memory.

![GPT-6 Astra against the best robot policy in each of RoboDojo's five capability areas](/writing/llms-robotics/fig3-capability-areas.jpg)

Task by task it's even sharper. Arrange digits into the largest number, or solve an equation: the LLM wins by miles. Build a tower, pour, insert tubes: the robot policies win by miles.

![Per-task scores: the LLM wins on reasoning tasks, robot policies win on precision and contact](/writing/llms-robotics/fig4-per-task.jpg)

On real hardware it was worse. The researchers stopped the real-robot tests after the LLM kept attempting unsafe movements, some of which damaged equipment.

An LLM can understand that a glass needs to go on a shelf. That doesn't mean it knows how to grip the glass, move it without knocking anything over, and put it down gently. Knowing *what* to do and knowing *how* to physically do it are different skills.

## Three ways to build a robot brain

Roughly, there are three designs:

1. **A robotics foundation model runs everything.** One large model, trained on robot data, turns images and instructions straight into movements. Fast and precise, but it can struggle with anything unfamiliar.
2. **The LLM plans and calls robot skills as tools.** The LLM decides "pick up the cup", and a trained grasping skill handles the actual movement. The LLM is the centre; trained skills, motion planning and reinforcement learning are its tools.
3. **The LLM controls the robot directly.** The LLM decides every movement itself. This is what the Astra test did.

My bet is on the second. It lets you ride the improvement curve of frontier LLMs, which is far steeper than anything robotics-specific models are on, while still using trained skills for the parts LLMs are bad at.

It also splits the hard problem of generalisation in two:

- **Task generalisation:** the LLM works out how to combine skills the robot already has to do something it was never trained on as a whole. This gets better for free with every new LLM.
- **Physical generalisation:** each skill learns to work across different objects, positions and environments. This is where the robotics work still has to happen.

You don't need to solve everything inside one enormous robotics model.

## The LLM writes the program, the robot runs it

There are two ways an LLM can work with robot skills:

- **As a live operator.** The LLM watches the whole task and decides what to call next. Flexible, but slow and expensive, since every step is an LLM call.
- **As an engineer.** The LLM plans the task up front and writes a program: which skills, in what order, and how to check each step.

Something like this (illustrative, not a real API):

```py
for obj in table_objects:
    pick(obj)
    place(obj, tray)
    verify_success()
```

That program can be tested in simulation, then run thousands of times, still reacting to what the sensors see, without calling the LLM once.

The early research here is striking. In the [X-Harness study](https://arxiv.org/abs/2611.34778), LLM-written programs scored **81.2** on the RoboMME benchmark, versus **51.5** for LLMs deciding live. In [Embodied Turing Machines](https://arxiv.org/abs/2610.12369), coding agents wrote a library of robot programs in advance; at test time no model ran at all, just code reading the cameras and sensors. On the same 42 RoboDojo tasks Astra was tested on, those programs succeeded **70.24%** of the time. The best VLA managed 27.96%.

And in [RoboDuo](https://arxiv.org/abs/2610.34108), a language-model-written program calls unchanged VLAs, checks whether each step worked, and calls smaller VLA skills to recover when it didn't. On a real two-arm robot, success went from **36.7%** to **53.3%**.

All of these come with caveats: simulation only, one benchmark, or small real-robot samples. But the direction is consistent. For an industrial robot doing the same job thousands of times, you can use a frontier LLM's intelligence to *build* the workflow without paying for it on every repetition.

## What I take from this

I think LLMs will lead robotics. General intelligence is improving faster than anything robotics-specific, and every jump makes robots better at understanding instructions, handling unfamiliar situations and planning complex tasks.

But better reasoning doesn't solve the body. Robots still need to grasp, move precisely, stay safe around people and things, and work reliably across different hardware. That's where the interesting work is now:

- **Reusable robot skills** that turn the LLM's instructions into physical actions.
- **Simulation and training data** to build those skills at scale.
- **Control** that adapts movements to each robot's motors and mechanics.
- **Evaluation** that proves it works, including on situations a skill hasn't seen.

The frontier labs are building the brain. The opportunity is in building everything that makes the body work.

---

**Sources**

- RoboDojo, [An Unexpected Robot Policy: Early Evaluations of GPT-6 Astra on RoboDojo and Beyond](https://arxiv.org/abs/2609.24170), September 2026, revised 29 November 2026.
- NVIDIA Seattle Robotics Lab, [RoboLab-120 leaderboard](https://research.nvidia.com/labs/srl/projects/robolab/leaderboard.html), accessed 10 December 2026; Moritz Reuss, [State of Robot VLA/WAM Research at ICLR 2027](https://research.nvidia.com/labs/srl/projects/vla-iclr-2027/), December 2026.
- X-Harness, [Toward Agentic Robotics: A Large-Scale Study of Harness Design for Robot-Use Agents](https://arxiv.org/abs/2611.34778), November 2026.
- Hu et al., [Embodied Turing Machines: Stateful Code for Robot Recursive Self-Improvement](https://arxiv.org/abs/2610.12369), October 2026.
- Wang et al., [RoboDuo: Attempt, Check and Atomic Recovery through Code for Vision-Language-Action Models](https://arxiv.org/abs/2610.34108), October 2026.
