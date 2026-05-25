# Discovery-to-Harness Playbook
## Motivation

프론티어 AI 랩에 있는 사람들의 인터뷰를 볼 때마다 비슷한 감각을 받았습니다. 데미스 하사비스를 포함해 최전선의 연구자와 리더들은 단순히 지금의 제품이나 기술을 설명하는 것이 아니라, 아직 대중에게 충분히 보이지 않는 다음 시대의 문제를 먼저 보고 있는 사람들처럼 느껴졌습니다.

그들이 공개적으로 말하는 내용은 대체로 구체적인 내부 전략이 아니라 더 압축된 언어로 나타납니다. “올바른 질문을 해야 한다”, “사고력이 중요해진다”, “판단력이 인간의 핵심 역할이 된다” 같은 표현들입니다. 저는 그 말들에 강하게 공감했지만, 동시에 질문이 남았습니다. 그렇다면 그 능력은 실제로 어떻게 기를 수 있을까? 무엇을 읽고, 어떤 기준으로 연습하며, 어떤 구조를 만들면 더 나은 사고로 이어질 수 있을까?

소프트웨어 엔지니어로서 저는 요구사항을 분해하고, 구현 경계를 정하고, 검증 가능한 형태로 만드는 방식에는 익숙합니다. 하지만 AI-native 환경에서는 그 사고만으로는 충분하지 않다고 느꼈습니다. 이제는 주어진 문제를 잘 구현하는 것뿐 아니라, 어떤 문제를 질문해야 하는지, 어떤 사고 모드로 접근해야 하는지, 어떤 지식을 외부에서 끌어와야 하는지, 무엇을 AI에게 위임하고 무엇은 사람이 판단해야 하는지를 다루는 능력이 더 중요해진다고 보았습니다.

Discovery-to-Harness Playbook은 그 질문에서 시작한 개인적인 학습 실험입니다. 막연히 “사고력”이나 “질문력”이 중요하다고 말하는 데서 멈추지 않고, 그 추상적인 능력을 모듈, 모드, 시드, 평가 케이스, 게이트가 있는 구조로 분해해보고자 했습니다. 목표는 AI에게 정답을 맡기는 것이 아니라, AI를 통해 제가 아직 모르는 지식과 방법론을 빠르게 탐색하고, 그것을 제 사고를 훈련할 수 있는 하네스로 바꾸는 것입니다.

## Structure & AI-Native Build Process

이 프로젝트는 제가 아직 모르는 추상 영역을 AI와 함께 구체화하는 방식으로 진행했습니다.

먼저 정의해야 했던 것은 “playbook”이었습니다. 여기서 playbook은 좋은 프롬프트 모음이 아니라, 프론티어 AI 랩의 인터뷰에서 반복되는 압축된 표현을 실제 사고 훈련 단위로 바꾸는 절차입니다.

진행 흐름은 다음과 같았습니다.

1. 프론티어 표현을 수집했습니다.  
   예를 들어 “CEO처럼 생각하라”, “올바른 질문을 하라”, “AI 시대에는 판단력이 중요하다” 같은 표현입니다.

2. 그 표현들이 실제로 어떤 능력을 가리키는지 물었습니다.  
   예를 들어 목표 설정, 위임 경계, 근거 확인, 실행 중단 조건, 모르는 도메인 진입, signal과 hype의 구분 같은 장면에서 발휘되는 능력으로 나누었습니다.

3. 각 능력을 훈련 가능한 playbook 단위로 바꾸었습니다.  
   추상적인 표현을 질문, 판단 기준, 산출물, 게이트로 다시 정의했습니다.

4. 필요한 기법을 선정했습니다.  
   문제 정의, 이해관계자 분석, 평가 설계, 근거 계약, 실패 모드 점검, 컨텍스트 정리 같은 카테고리별로 사용할 기법을 분류했습니다.

5. 기법의 근거를 확인했습니다.  
   AI를 활용해 관련 논문, 실무 프레임워크, 방법론을 탐색하고, 각 기법이 어떤 상황에서 유효한지 정리했습니다.

6. mode와 router를 만들었습니다.  
   모든 입력을 같은 방식으로 처리하지 않고, orientation, exploration, framing, shaping, harness, critique, improvement, context-hygiene 같은 사고 모드로 나누었습니다.

7. 마지막으로 이를 skill화했습니다.  
   모드, 라우터, 시드, 평가 케이스, 압박 시나리오를 연결해 단순 문서가 아니라 실제로 사고 전환을 연습할 수 있는 하네스 구조로 만들었습니다.

결과적으로 이 프로젝트는 특정 도메인의 정답을 정리한 것이 아니라, 낯선 추상 개념을 AI와 함께 탐색하고, 기법과 근거를 붙이고, 모드와 평가 구조를 통해 훈련 가능한 skill로 바꾸는 실험입니다.

## Prior Work

이 프로젝트는 이전에 만든 [make-verifiable](https://github.com/mwroh-dev/make-verifiable)의 문제의식을 더 상위 레벨로 확장한 작업입니다.

`make-verifiable`이 모호한 요청을 검증 가능한 실행 스펙으로 바꾸는 실험이었다면, Discovery-to-Harness Playbook은 그보다 앞단의 문제를 다룹니다.

여기서의 관심사는 프롬프트 한 문장을 명확하게 만드는 것이 아니라, 낯선 문제 앞에서 어떤 사고 모드로 전환해야 하는지, 어떤 지식을 가져와야 하는지, 어떤 기준으로 실행을 막거나 진행해야 하는지를 판단하는 것입니다.

---

> **Status:** This repository now includes the full mode / router / technique / QA / runtime layers plus a compact `SKILL.md` skill entrypoint. It is published as a source library and reference skill; target-specific packaging into an installable bundle is a separate step (see [docs/PACKAGING_READINESS.md](./docs/PACKAGING_READINESS.md)). Start from [SKILL.md](./SKILL.md) and [AGENTS.md](./AGENTS.md).

## Repository Map

- [Glossary](./reference/GLOSSARY.md)
- [Artifact Registry](./reference/ARTIFACT_REGISTRY.md)
- [Dependency Graph](./reference/DEPENDENCY_GRAPH.md)
- [01 Problem Framing](./playbook/01-problem-framing/index.md)
- [02 Stakeholder & Reality Map](./playbook/02-stakeholder-reality-map/index.md)
- [03 Workflow / Trigger / Tool Map](./playbook/03-workflow-trigger-tool-map/index.md)
- [04 Success & Eval Design](./playbook/04-success-eval-design/index.md)
- [05 Evidence Contract](./playbook/05-evidence-contract/index.md)
- [06 Behavior Spec & Authority](./playbook/06-behavior-spec-authority/index.md)
- [07 Architecture Fit](./playbook/07-architecture-fit/index.md)
- [08 Approval & Governance](./playbook/08-approval-governance/index.md)
- [09 Failure Mode & Red Team](./playbook/09-failure-mode-red-team/index.md)
- [10 Context / Skill Hygiene](./playbook/10-context-skill-hygiene/index.md)
- [Output Templates](./templates/README.md)
- [Source Cases](./examples/source-cases/)
- [Filled Template Examples](./examples/filled-templates/)
- [Integration Audits](./docs/audits/INTEGRATION_READINESS_REPORT.md)

## How To Use

### Full Linear Workshop Use

1. Start with `playbook/01-problem-framing/module.md`.
2. Move through modules in order unless a gate explicitly sends you back.
3. Use each module's `Technique Sequence` as the default interview flow.
4. Use technique-level `technique.md` cards when a module step needs execution detail.
5. Use references only to verify source grounding, not as interview scripts.
6. Run the red-test review before treating the output as a harness specification.

### Source Library Use Before Router Construction

Do not assume every conversation requires all 10 modules. Use the [Artifact Registry](./reference/ARTIFACT_REGISTRY.md) and [Dependency Graph](./reference/DEPENDENCY_GRAPH.md) to decide which artifacts are missing.

Use the source library this way:

1. Identify the artifact the user appears to need.
2. Check which required inputs are missing.
3. Use the relevant module metadata to decide whether the module applies.
4. Use technique `Decision Role` to avoid letting weak heuristics make gate decisions.
5. Use templates to inspect whether the artifact is complete.

This is still source preparation, not a router. Do not add mode labels or routing classifier data here.

## Design & Architecture

The full design rationale — mode/router layer, technique layer, source-grounding policy, agent-runtime boundary, QA layer, runtime integration, and the review/confidence gates — lives in [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md).

Key entrypoints:

- [SKILL.md](./SKILL.md) — compact skill runtime entrypoint
- [AGENTS.md](./AGENTS.md) — cross-agent repository operating rules
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — layer-by-layer design notes



