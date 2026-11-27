# llama.cpp help

> **Read when:** using local GGUF models, Pi's `/llama` router, or troubleshooting CUDA on WSL.
> **Write policy:** Update only when Perry explicitly asks. Prefer verified facts; mark untested tips and include them only when they prevent significant churn.

## Pi router

- Start `llama-server` without `-m`/`--model` for router mode; `--jinja` enables compatible chat templates and tool calling. `/login llama.cpp` connects Pi to the server; `/llama` manages models and `/model` selects one. With `--no-models-autoload`, load through `/llama` first.
- `LLAMA_ARG_MODELS_DIR` selects the router's model directory; `~/.agents/setup.sh` sets it under `${XDG_DATA_HOME:-$HOME/.local/share}/llama.cpp/models`. `~/models` is a compatibility symlink on vicki. Pi talks to the router, not directly to the files.
- Ollama exports are base GGUF files; adapters, vision projectors, and Ollama-specific templates/settings may be separate. Verify those components before expecting equivalent behavior.

## CUDA on vicki

- The WSL host has an RTX 3050 Ti with 4 GiB VRAM. `mise` selects the locally built CUDA installation at `~/.local/opt/llama.cpp-cuda`; source is `~/src/llama.cpp-cuda`. The install needs its `lib` directory on `LD_LIBRARY_PATH` (set in `~/.bashrc` for interactive shells).
- Check the selected binary with `mise which llama-server`, and acceleration with `llama-cli --list-devices`; a CPU-only build reports no GPU devices. Non-interactive shells may need `LD_LIBRARY_PATH` set explicitly.
- A Qwen2.5 3B Q4_K_M GGUF was verified on CUDA with `llama-bench`; 4 GiB VRAM may require partial offload for larger models or contexts. Start with a modest context and load one model at a time.
