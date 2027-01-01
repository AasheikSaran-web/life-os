'use strict';
// 896 concepts. '#' starts a part, '=' starts a topic, then seven 'Concept: what to understand' lines.
// Progress is saved by line number, so never reorder or remove lines: learn.js sets the study order.
const LEARN_TEXT = `
# Research basics
= How research works
Research question: what makes a question narrow enough to answer
Three-pass paper reading: skim, understand, then rebuild the argument
Strong paper review: problem, idea, evidence, weakness, next step
Novelty: how a contribution differs from the closest earlier work
Baseline: why a fair comparison decides if a result matters
Ablation study: remove one part at a time to see what helps
Reproducibility: what someone needs to repeat your result
= Measuring well
Mean, median and geometric mean: which one suits speedups
Variance and standard deviation: how spread changes what you can claim
Confidence interval: the range your true value likely sits in
Hypothesis test: what a p-value does and does not say
Error bars: what they must state to be useful
Speedup and efficiency: two ways to report a faster design
Pareto frontier: designs where improving one goal hurts another
# Digital design
= Numbers and logic
Two's complement: one adder handles plus and minus
Boolean algebra: simplify logic with a few laws
Karnaugh map: group ones to find smaller logic
Multiplexer: choose one input, and build any function from it
Decoder and encoder: turn a code into one active line and back
Fixed-point numbers: fractions with a fixed binary point
Floating-point numbers: sign, exponent and fraction trade range for precision
= Arithmetic circuits
Ripple-carry adder: why delay grows with width
Carry-lookahead adder: compute carries early
Prefix adder: a tree of carries in logarithmic depth
Carry-save adder: add three numbers without moving carries along
Booth encoding: fewer partial products in a multiplier
Wallace tree: shrink partial products in parallel
Multiply-accumulate unit: the core operation of AI hardware
= Storage and time
Latch and flip-flop: level-sensitive against edge-triggered
Setup time: data must arrive before the clock edge
Hold time: data must stay after the clock edge
Clock period: the slowest path sets the speed
Metastability: what happens when data changes at the edge
Synchroniser: two flip-flops lower the failure rate
Reset: synchronous and asynchronous release
= State machines
Moore machine: outputs depend on the state only
Mealy machine: outputs also depend on inputs
State encoding: binary, one-hot and Gray trade-offs
Datapath and controller: split the work from the decisions
Counter and shift register: small blocks used everywhere
Arbiter: share one resource fairly
Handshake: valid and ready pass data safely
= Verilog and SystemVerilog
Blocking and non-blocking assignment: which one belongs in clocked logic
Inferred latch: how a missing case creates storage
Parameterised module: one design for many sizes
Generate block: build repeated hardware
Synthesizable subset: code that becomes gates
Testbench: drive inputs and check outputs on its own
Assertion: state a rule the design must always obey
= Buffers and clock crossing
Synchronous FIFO: pointers, full and empty
Asynchronous FIFO: move data between two clocks
Gray code pointer: only one bit changes at a time
Skid buffer: keep full speed when the receiver stalls
Backpressure: how a slow stage tells others to wait
Clock-domain crossing: when a single bit is not enough
Credit-based flow control: send only when space is promised
= Speed by structure
Pipelining: more stages raise throughput
Latency and throughput: one result's time against results per second
Retiming: move registers to balance delay
Unrolling: copy hardware to do more each cycle
Time multiplexing: reuse one unit for many jobs
Initiation interval: cycles between new inputs
Critical path: find it before you optimise
= Verification
Directed and random tests: what each one finds
Functional coverage: measure what you actually tested
Scoreboard: compare the design with a reference model
Constrained random: random inputs that still make sense
Universal Verification Methodology: reusable test parts
Formal verification: prove a property for all inputs
Bounded model checking: search for a bug within k cycles
= Interfaces
AXI bus: five separate channels
AXI-Stream: simple one-way data flow
APB: a simple bus for control registers
Memory-mapped registers: software talks to hardware by address
Interrupt: hardware asks for attention
Direct memory access: move data without the processor
SPI, I2C and UART: three slow, common links
= Programmable logic
Lookup table: a small memory that acts as logic
FPGA fabric: logic blocks, routing and switches
Block RAM: memory built into the FPGA
DSP slice: hard multiply-add blocks
FPGA and ASIC: when each one makes sense
High-level synthesis: C-like code to hardware
Hardware prototype: test real speed before tapeout
# From RTL to chip
= Transistors
MOSFET: a gate voltage controls current
Threshold voltage: where a transistor starts to conduct
CMOS inverter: pull-up and pull-down networks
Static CMOS gate: build NAND and NOR
Transistor sizing: width trades speed for area and load
FinFET: wrap the gate around a fin for better control
Gate-all-around transistor: surround the channel on every side
= Delay and power
RC delay: resistance and capacitance set the speed
Logical effort: size a path for least delay
Dynamic power: capacitance, voltage squared, frequency, activity
Leakage power: current that flows while idle
Dennard scaling: why power density once stayed flat
Dark silicon: why parts of a chip must stay off
Energy-delay product: one number for speed and energy together
= Synthesis
Standard cell library: ready-made gates with known timing
Logic synthesis: RTL to a gate netlist
Technology mapping: match logic to available cells
Timing constraints: tell the tool what the clock needs
Process corner: slow, typical and fast silicon
Clock gating: stop the clock to save power
Area, timing and power report: read the three together
= Timing closure
Static timing analysis: check every path without inputs
Slack: how much time is left
Clock skew: the edge arrives at different times
Clock jitter: the edge itself moves
False path: a path that never matters
Multicycle path: a path allowed more than one cycle
Hold fixing: add delay to short paths
= Physical design
Floorplan: place the big blocks first
Power grid: bring stable supply everywhere
Placement: put cells near what they talk to
Clock tree synthesis: deliver the clock evenly
Routing: connect everything on metal layers
Congestion: too many wires in one area
Parasitic extraction: real wire resistance and capacitance
= Signoff
Design rule check: shapes the factory can make
Layout versus schematic: the layout matches the netlist
IR drop: supply voltage falls across wires
Electromigration: current slowly moves metal
Antenna effect: charge during manufacture can harm gates
Crosstalk: a wire disturbs its neighbour
GDSII: the file sent to the factory
= Power management
Voltage and frequency scaling: slow down to save energy
Power gating: switch a block off fully
Voltage island: different supplies for different blocks
Level shifter: pass signals between voltages
Isolation cell: hold safe values when a block is off
Retention register: remember state through power-off
Near-threshold computing: low energy, low speed, more variation
= Test and yield
Stuck-at fault: a simple model of a broken wire
Scan chain: reach internal flip-flops for testing
Automatic test pattern generation: find inputs that reveal faults
Built-in self-test: the chip checks itself
JTAG: a standard port for test and debug
Yield: the share of chips that work
Redundancy: spare parts repair a bad chip
= Clocks and mixed signals
Phase-locked loop: make a fast clean clock
Delay-locked loop: align a clock edge
Analog-to-digital converter: turn a voltage into bits
Digital-to-analog converter: turn bits into a voltage
Sense amplifier: detect a tiny voltage difference
Serialiser and deserialiser: fast links over few wires
Eye diagram: see link quality at a glance
= Chips as products
Multi-project wafer: share the cost of a tapeout
Open process design kit: what SKY130 gives you
OpenLane flow: open tools from RTL to GDS
Chiplet: build a system from smaller dies
2.5D and 3D integration: place or stack dies close together
Silicon bring-up: the first tests on a new chip
Cost per die: wafer price, die area and yield
# Computer architecture
= Instruction sets
Instruction set architecture: the contract between software and hardware
RISC and CISC: simple against rich instructions
RISC-V base ISA: a small open instruction set
Addressing modes: how an instruction finds its data
Calling convention: who saves which registers
Privilege levels: separate user code from the system
Custom instruction: extend RISC-V for your accelerator
= The simple pipeline
Five-stage pipeline: fetch, decode, execute, memory, write back
Data hazard: an instruction needs a result not ready yet
Forwarding: pass results straight between stages
Load-use stall: why one bubble remains
Control hazard: the next address is not known
Structural hazard: two instructions want one unit
Precise exception: stop as if in program order
= Performance laws
Iron law: instructions, cycles per instruction and cycle time
Amdahl's law: the slow part limits the gain
Gustafson's law: bigger problems scale better
Little's law: items inside equal rate times time
Roofline model: compute-bound or memory-bound
Benchmark suite: why one program is not enough
Simulation and real measurement: what each can hide
= Branch prediction
Static prediction: always guess the same way
Two-bit counter: change your mind only after two misses
Global history: recent branches hint at the next
Branch target buffer: remember where a branch goes
TAGE predictor: several history lengths at once
Return address stack: predict function returns
Misprediction penalty: why deep pipelines lose more
= Out-of-order execution
Instruction-level parallelism: find work that can overlap
Scoreboarding: track which units and registers are busy
Tomasulo's algorithm: reservation stations and tags
Register renaming: remove false dependences
Reorder buffer: finish out of order, commit in order
Load-store queue: keep memory operations correct
Memory disambiguation: guess whether two addresses match
= Wide and parallel cores
Superscalar: several instructions every cycle
VLIW: the compiler schedules in advance
SIMD: one instruction, many data items
Vector processor: long vectors with a set length
Vector chaining: start before the whole vector is ready
Simultaneous multithreading: threads share one core
Decoupled access-execute: split address work from compute
= Cache basics
Locality: recent and nearby data is used again
Direct-mapped cache: one place for each block
Set-associative cache: a few places for each block
Cache miss types: compulsory, capacity and conflict
Average memory access time: hit time plus miss cost
Write-back and write-through: when memory is updated
Replacement policy: which block leaves
= Better caches
Inclusive and exclusive caches: what levels share
Miss status register: keep working during a miss
Victim cache: save recently removed blocks
Stride prefetcher: fetch ahead on a regular pattern
Prefetch accuracy and coverage: two ways to judge it
Cache partitioning: protect one program from another
Scratchpad memory: software decides what stays close
= Virtual memory
Virtual address: each program sees its own memory
Page table: map virtual to physical pages
Translation lookaside buffer: cache the mappings
Page fault: bring a missing page in
Huge pages: fewer entries cover more memory
Multi-level page table: save space for sparse mappings
IOMMU: address translation for devices
= Multicore memory
Cache coherence: all cores agree on one location
MESI protocol: modified, exclusive, shared, invalid
Snooping: every cache watches the bus
Directory coherence: ask a list instead of everyone
False sharing: two variables fight over one block
Memory consistency: the order cores may see writes
Sequential consistency: the simplest order to reason about
= Synchronisation
Atomic operation: read and change without interruption
Compare-and-swap: update only if unchanged
Lock: only one thread at a time
Barrier: wait until everyone arrives
Memory fence: force an order between accesses
Lock-free structure: progress without locks
Transactional memory: commit all or nothing
= On-chip networks
Bus and crossbar: simple and fast, but hard to grow
Network topology: ring, mesh and torus
Bisection bandwidth: traffic across the middle
Routing algorithm: choose a path without deadlock
Wormhole switching: send a packet in small pieces
Virtual channel: several queues share one link
Network on chip for AI: move weights and activations well
= Graphics processors
GPU execution model: many threads in groups
Warp: threads that run in step
Branch divergence: when a warp splits
GPU memory hierarchy: registers, shared, cache and global
High-bandwidth memory: wide stacked memory near the GPU
CUDA programming model: kernels, blocks and threads
Tensor core: a matrix unit inside the GPU
= Specialisation
Domain-specific architecture: give up generality for efficiency
Accelerator offload: when moving the work is worth it
Coarse-grained reconfigurable array: word-level units you can rewire
Dataflow architecture: run when the inputs are ready
Loosely and tightly coupled accelerators: where to attach them
Accelerator wall: limits to what specialising can gain
Hardware and software co-design: change both for a better whole
= Modelling tools
Cycle-accurate simulator: exact but slow
Trace-driven simulation: replay recorded accesses
gem5: a full-system architecture simulator
Ramulator: a DRAM simulator from the Mutlu group
Analytical model: fast formulas for early choices
Design space exploration: search many designs in order
Simulation sampling: run parts, estimate the whole
= Datacentres and systems
Warehouse-scale computer: the datacentre as one machine
Tail latency: the slowest requests matter
Remote direct memory access: read another machine's memory
Compute Express Link: share memory across devices
Load balancing: spread work evenly
Fault tolerance: keep working when parts fail
Total cost of ownership: buying plus running
# Memory systems
= SRAM and DRAM cells
Six-transistor SRAM cell: fast storage that holds itself
Static noise margin: how safe a stored bit is
DRAM cell: one transistor and one capacitor
DRAM sensing: share charge and amplify it
DRAM refresh: capacitors leak, so rewrite them
Row buffer: an open row is quick to read
DRAM organisation: channel, rank, bank, row and column
= DRAM timing
Activate, read and precharge: the basic command steps
Row hit, miss and conflict: three very different delays
DRAM timing parameters: what tRCD, tRP and tRAS protect
Bank-level parallelism: overlap work in different banks
Memory controller: turns requests into commands
Open-page and closed-page policy: keep the row or close it
Address mapping: spread data across banks
= Memory scheduling
First-ready scheduling: serve row hits first
Memory interference: programs slow each other down
Fair scheduling: avoid starving one program
Quality of service: promise a minimum speed
Write draining: group writes to cut switching
Retention-aware refresh: refresh strong rows less often
Low-latency DRAM: use the spare margin in timing
= Reliability
RowHammer: repeated access flips nearby bits
RowHammer defence: refresh the neighbours in time
Error-correcting code: detect and fix flipped bits
Hamming code: locate a single wrong bit
Chipkill: survive a whole failed chip
Soft error: a particle flips a bit
On-die ECC: correction hidden inside the chip
= Emerging memories
Ferroelectric material: polarisation that stays without power
FeRAM: a bit stored in a ferroelectric capacitor
FeFET: a ferroelectric layer inside the transistor gate
Hafnium oxide ferroelectric: works with standard chip processes
Wake-up and fatigue: how cycling changes the material
Imprint and retention: why a stored state drifts
Destructive read: why FeRAM writes back after reading
= More non-volatile memory
Resistive RAM: a filament sets the resistance
Phase-change memory: crystal and glass states
Magnetic RAM: store bits in magnet direction
Spin-transfer torque: switch a magnet with current
Endurance: how many writes a cell survives
Selector device: stop sneak currents in a crossbar
Comparing memories: speed, density, energy and endurance
= Flash and storage
Floating-gate cell: trapped charge holds the bit
Multi-level cell: more bits, smaller margins
Flash erase block: write small, erase big
Flash translation layer: hide the erase problem
Garbage collection in flash: free blocks cost extra writes
Wear levelling: spread writes evenly
3D NAND: stack cells upward
= Data movement
Memory wall: compute grew faster than memory
Energy of data movement: a DRAM read costs far more than an add
Near-memory processing: compute beside the memory
Processing using memory: the array itself computes
Hybrid memory system: fast and large memories together
Data compression in memory: fit and move more
Data-centric design: bring compute to the data
= Computing inside DRAM
RowClone: copy a row inside DRAM
Triple-row activation: a majority vote with charge
Ambit: bulk AND, OR and NOT in DRAM
In-memory addition: bit-serial arithmetic across columns
Data layout for in-DRAM compute: why bits are stored vertically
UPMEM system: real DRAM chips with small processors
Programming for in-memory compute: who decides what runs there
= Analog in-memory computing
Crossbar: a grid that multiplies by Ohm's law
Current summing: add along a wire with Kirchhoff's law
Input encoding: voltage level, pulse width or bit-serial
Converter overhead: ADCs can take most of the energy
Device variation: cells are never identical
Bit slicing: spread one weight over several cells
Noise-aware training: teach the model to accept errors
= Digital in-memory computing
SRAM compute-in-memory: logic beside each cell
Bitline computing: read two rows at once
Digital and analog in-memory: accuracy against density
Adder tree: sum many partial results
Macro and system: why a great array can give a weak chip
Mapping networks to arrays: fill the array and limit rewrites
Fair comparison of arrays: same precision, same technology
= Memory research practice
DRAM characterisation: measure real chips
SoftMC and DRAM Bender: FPGA tools for testing DRAM
Workload characterisation: find the real bottleneck
Memory trace analysis: read access patterns
Memory security: leaks through shared memory
Memory for large models: capacity and bandwidth limits
Open problem in memory: write one you could work on
# Machine learning
= Maths for learning
Vectors and dot product: measure alignment
Matrix multiplication: combine linear maps
Eigenvalues: directions that only stretch
Singular value decomposition: any matrix as rotate, stretch, rotate
Gradient: the direction of steepest increase
Chain rule: how backpropagation works
Jacobian: all first derivatives in one matrix
= Probability for learning
Random variable: numbers with chances
Expectation: the long-run average
Bayes' rule: update belief with evidence
Gaussian distribution: why it appears so often
Maximum likelihood: choose parameters that fit the data best
Entropy: average surprise
KL divergence: how one distribution differs from another
= Learning basics
Linear regression: fit a line by least squares
Logistic regression: a probability for two classes
Loss function: what the model is asked to reduce
Gradient descent: small steps downhill
Overfitting: memorising instead of learning
Regularisation: prefer simpler solutions
Train, validation and test split: keep an honest final check
= Neural networks
Perceptron: a weighted sum and a threshold
Activation function: why layers need nonlinearity
Multilayer perceptron: stacked simple functions
Backpropagation: reuse gradients layer by layer
Vanishing gradient: signals fade in deep networks
Weight initialisation: start with balanced signals
Universal approximation: what it promises and what it does not
= Training well
Stochastic gradient descent: learn from small batches
Momentum: keep moving in a useful direction
Adam: a separate step size for each weight
Learning rate schedule: warm up, then slow down
Batch normalisation: steady the layer inputs
Dropout: switch units off at random
Early stopping: stop when validation stops improving
= Convolutional networks
Convolution: one small filter used everywhere
Stride and padding: control the output size
Receptive field: how much input a unit sees
Pooling: summarise a small area
Residual connection: give gradients a short path
Depthwise separable convolution: far fewer operations
Counting operations: compute MACs for a layer by hand
= Attention
Embedding: turn tokens into vectors
Query, key and value: match, then collect
Scaled dot-product attention: why we divide by root d
Multi-head attention: look in several ways at once
Positional encoding: tell the model the order
Layer normalisation: steady each token separately
Transformer block: attention, feed-forward and residuals
= Language models
Tokenisation: split text into pieces
Next-token prediction: the simple goal behind large models
Scaling laws: how loss falls with size and data
Key-value cache: do not recompute old tokens
Prefill and decode: two phases with different bottlenecks
Sampling temperature: control randomness
Mixture of experts: use only part of the model each time
= Adapting models
Transfer learning: start from a trained model
Fine-tuning: adapt weights to your task
LoRA: train small low-rank changes
Prompting: give examples instead of training
Learning from human feedback: train on preferences
Retrieval-augmented generation: look facts up first
Evaluation leakage: when test data was already seen
= Other model families
Recurrent network: carry a state through time
LSTM: gates decide what to remember
Graph neural network: learn from neighbours
Autoencoder: compress and rebuild
Diffusion model: learn to remove noise
Reinforcement learning: learn from reward
State space model: long sequences with a compact state
= Efficient models
Quantisation: use fewer bits for each number
Quantisation-aware training: practise with low precision
Pruning: remove weights that matter least
Structured sparsity: remove whole blocks that hardware can skip
Knowledge distillation: a small model learns from a big one
Neural architecture search: let an algorithm pick the design
Low-rank factorisation: split one big matrix into two small ones
= Training at scale
Data parallelism: same model, different data
Model parallelism: split the model itself
Pipeline parallelism: split by layers
All-reduce: combine gradients across devices
Mixed-precision training: low precision where it is safe
Gradient checkpointing: recompute to save memory
Communication bottleneck: when adding devices stops helping
# AI accelerators
= Accelerator basics
Why AI fits hardware: regular, parallel and tolerant of error
Processing element: a MAC with a little storage
Spatial and temporal architecture: many talking units or one central control
Accelerator memory hierarchy: registers, buffer, DRAM
Data reuse: read once, use many times
Energy breakdown: where the joules really go
Peak and real performance: why utilisation matters
= Dataflows
Loop nest: write a layer as nested loops
Weight stationary: keep weights still
Output stationary: keep partial sums still
Input stationary: keep inputs still
Row stationary: the idea behind Eyeriss
Loop order: which data is reused where
Loop tiling: cut work to fit a buffer
= Systolic arrays
Systolic array: data pulses through neighbours
Matrix multiply on an array: trace a 3 by 3 example
Skewed input: why data enters in a staircase
Array utilisation: small layers waste units
Tensor Processing Unit: a large systolic matrix unit
Unified buffer: one large on-chip memory
Systolic limits: sparsity and odd shapes
= Mapping
Mapping: place each operation in space and time
Spatial unrolling: loops spread over units
Temporal mapping: loops run over time
Map space: the count of legal mappings is huge
Timeloop: estimate cost for a mapping
Accelergy: estimate energy from components
Mapper search: random, heuristic or learned
= Eyeriss in depth
Eyeriss network: deliver data to the right units
Run-length compression: shrink zeros
Zero gating: skip energy when an input is zero
Eyeriss v2: flexible network for small models
Hierarchical mesh: change between broadcast and unicast
Chip measurement: voltage, frequency and real power
Critical reading: list two limits of Eyeriss
= Precision
Integer inference: scale, zero point and rounding
Per-channel quantisation: one scale for each channel
Bit-serial arithmetic: time grows with precision
Bit-level composable unit: join small multipliers
bfloat16: float range with fewer fraction bits
Block floating point: a shared exponent
Posit: another way to spend bits
= Sparsity
Sources of zeros: pruning and ReLU
Compressed sparse row: store only the nonzeros
Bitmap format: one bit for each position
Gating and skipping: save energy, or save time too
Sparse intersection: find matching nonzeros
Load imbalance: some units get more nonzeros
Sparse overhead: when the bookkeeping costs more
= Sparse tensor algebra
Inner-product multiply: match rows with columns
Outer-product multiply: many partial matrices to merge
Gustavson's algorithm: build the result row by row
Tensor index notation: describe any kernel briefly
Fibre tree: one picture for all sparse formats
Sparseloop: model sparse accelerators quickly
Real sparsity patterns: why random zeros mislead
= Attention hardware
Attention cost: grows with the square of length
Softmax in hardware: exponent and divide
Flash attention: tile to stay in fast memory
Token pruning: skip words that matter little
Key-value cache compression: fit longer context
Speculative decoding: a small model guesses ahead
Continuous batching: keep serving hardware busy
= Serving large models
Time to first token: what the user feels first
Tokens per second: what the system delivers
Memory-bound decoding: bandwidth sets the speed
Batching trade-off: throughput against wait
Splitting prefill and decode: a machine for each phase
Energy per token: a fair efficiency number
Multi-chip inference: cut the model across devices
= Reconfigurable accelerators
CGRA processing element: choose its operations
CGRA interconnect: track-based or neighbour links
Amber: a CGRA system chip from Stanford
Unified buffer abstraction: describe streams, not addresses
Specialised processing element: find common operations to merge
Fine-grained power domains: switch off idle tiles
Fast reconfiguration: change jobs with little delay
= Edge chips
CHIMERA: resistive memory on an edge AI chip
Non-volatile weights: wake instantly, no reloading
MINOTAUR: a posit-based edge transformer accelerator
On-device learning: update weights under tight limits
Always-on sensing: microwatts while waiting
Duty cycling: sleep most of the time
Energy harvesting: compute when power comes and goes
= Vision and robots
Video compression: predict, then code the difference
Hardware for video coding: parallel and dependent parts
Depth estimation: distance from images
Visual-inertial odometry: track motion from camera and sensor
Motion planning hardware: fast collision checks
Algorithm and hardware co-design: a cheaper algorithm beats a faster chip
Energy budget of a small robot: compute against motion
= Chiplets for AI
Chiplet accelerator: many small dies as one
Simba: scale inference across chiplets
Die-to-die link: energy for each bit
Non-uniform latency: place work near its data
Package-level network: a second network to manage
Wafer-scale engine: keep the wafer whole
3D stacked memory: bandwidth against heat
= Accelerator generators
Hardware generator: a program that writes RTL
Chisel: hardware built inside Scala
Gemmini: a systolic array generator for RISC-V
MAGNet: generate and tune an accelerator
Template and free-form design: what you can change
Bayesian optimisation: search when each try is slow
Agile hardware: short loops from idea to layout
= System integration
Accelerator interface: commands, queues and memory
RoCC interface: attach an accelerator to a RISC-V core
Driver and runtime: software that feeds the chip
Memory coherence for accelerators: share or copy
Host bottleneck: pre-processing can dominate
End-to-end speed: include all the small costs
MLPerf: shared rules for comparing systems
= Judging accelerators
TOPS per watt: what the number hides
Technology scaling: compare chips from different nodes
Equal accuracy comparison: speed without quality means little
Area efficiency: work done per square millimetre
Flexibility: performance on models that do not exist yet
Programmability: how much effort users need
Honest evaluation: list what you did not measure
# Compilers and co-design
= Front end
Lexer: characters to tokens
Parser: tokens to a tree
Abstract syntax tree: the program's structure
Type checking: catch mistakes early
Intermediate representation: a form that is easy to improve
Three-address code: one simple operation each line
Control-flow graph: blocks and jumps
= Analysis
Basic block: code with one way in and out
Dominator: a block you must pass through
Static single assignment: each variable set once
Phi node: merge values from two paths
Liveness: which values are still needed
Reaching definitions: where a value may come from
Alias analysis: can two pointers touch the same place
= Optimisation
Constant propagation: compute known values early
Dead code elimination: remove what nobody uses
Common subexpression elimination: compute once
Loop-invariant code motion: move fixed work outside
Inlining: replace a call by its body
Strength reduction: swap a costly operation for a cheap one
Peephole optimisation: fix small patterns
= Back end
Instruction selection: cover a tree with instructions
Instruction scheduling: order work to avoid stalls
Register allocation: fit values into few registers
Graph colouring: one classic way to allocate
Spilling: move values to memory
Modulo scheduling: overlap loop iterations
Vectorisation: turn loops into SIMD
= Loop transformations
Data dependence: what order must be kept
Loop interchange: swap loops for locality
Loop fusion: join loops to share data
Loop skewing: expose hidden parallelism
Tiling for cache: work on blocks that fit
Polyhedral model: loops as points in space
Affine schedule: a formula for when each point runs
= Tools for compilers
LLVM: a shared middle for many languages
LLVM pass: write one small transformation
MLIR: many levels of representation together
Dialect: operations for one domain
Progressive lowering: step down one level at a time
Pattern rewriting: replace matched operations
Google Summer of Code project: find a compiler issue you can fix
= Tensor compilers
Computation graph: a model as operations and edges
Operator fusion: remove memory trips between layers
Halide: separate what from when
Schedule: order, tiles and parallelism
TVM: search for fast kernels
XLA: compile whole graphs for accelerators
Auto-tuning: let measurements guide the compiler
= Compiling to accelerators
Mapping to a CGRA: place and route operations
Graph covering: fit operations to tiles
Memory planning: reuse buffers safely
Instruction stream design: what the chip is told
Rewrite rule synthesis: find rules automatically
Equality saturation: keep many equal programs at once
Compiler and hardware gap: when the chip moves first
= Co-design loop
Voyager: a generator for accelerators and their software
Common hardware-software language: describe both sides once
Cost model: predict before you build
Workload selection: avoid designing for one model
Ablation for co-design: which side gave the gain
Versioned experiments: know which code made each number
End-to-end demo: one real app beats ten charts
= Correct and testable
Differential testing: compare two compilers
Fuzzing: strange inputs find bugs
Satisfiability solver: does any input break this
SMT solver: reason about numbers and bits
Translation validation: prove one compile was right
Performance regression test: catch slowdowns
Writing a minimal bug report: the smallest failing case
# Hardware security
= Cryptography basics
Threat model: who attacks and what they can do
Symmetric encryption: one shared key
AES round: substitute, shift, mix and add key
Galois field arithmetic: the maths inside AES
Modes of operation: why ECB leaks patterns
Galois/Counter Mode: encrypt and authenticate together
Public-key cryptography: separate lock and key
= AES in hardware
S-box design: table or composite-field logic
Key expansion: compute early or on the fly
Iterative and pipelined AES: area against speed
AES-GCM throughput: why the hash can be the limit
Hash function: a fixed fingerprint for any data
True random number generator: entropy from physics
Constant-time design: no timing that depends on secrets
= Side channels
Side-channel attack: secrets leak through physics
Simple power analysis: read operations from a trace
Differential power analysis: statistics reveal the key
Masking: split a secret into random shares
Cache timing attack: speed reveals addresses
Spectre: speculation leaves traces
Fault injection: cause an error, learn a secret
= Isolation
Hardware sandbox: limit what untrusted code can touch
Trusted execution environment: a protected area in the chip
Secure boot: check every stage at start
Root of trust: the part everything else relies on
Physical memory protection: RISC-V access rules
Capability architecture: pointers that carry rights
Sandboxing AI agents: limit tools, memory and network
= Security in practice
Hardware Trojan: a hidden change in a design
Physical unclonable function: a fingerprint from variation
Supply chain risk: trust in every step to the chip
Security verification: check that secrets never flow out
Information-flow tracking: follow tainted data
Post-quantum cryptography: safe against quantum computers
Responsible disclosure: report a flaw safely
# PhD ready
= Performance modelling
Queueing theory: waiting grows sharply near full load
Markov chain: the next step depends only on now
Monte Carlo method: estimate with random samples
Regression model: predict cost from features
Linear programming: best choice under linear limits
Integer programming: best choice with whole numbers
Dynamic programming: solve once, reuse
= Algorithms to know
Big-O notation: growth, not exact time
Graph search: breadth-first and depth-first
Shortest path: Dijkstra's idea
Simulated annealing: accept worse moves early
Genetic algorithm: mix and change good designs
Approximation algorithm: a near-best answer with a promise
NP-hard problem: why we settle for heuristics
= Scientific writing
Abstract: problem, gap, idea, result
Introduction: make the reader need your idea
Figure design: one message in each figure
Related work: group by idea, not by paper
Results section: claim first, evidence next
Limitations: say them before reviewers do
Rebuttal: answer calmly with data
= Talking about research
One-minute pitch: explain your work to anyone
Research talk: one main idea, told as a story
Poster: readable from two metres
Answering questions: pause, repeat and be honest
Teaching a concept: find the smallest example
Giving feedback: specific, kind and useful
Working with co-authors: agree roles and order early
= Research taste
Important problem: who cares if you solve it
Technology trend: what is getting cheaper or harder
Contrarian idea: what most people assume wrongly
Failure log: what did not work and why
Research roadmap: three linked projects, not one
Fit with Raina: link your work to agile accelerators
Fit with Mutlu: link your work to data-centric computing
= Applying well
Fit with Sze: link your work to energy-efficient AI
Statement of purpose: past work, future question, good fit
Strong recommendation letter: help people write with examples
Academic CV: results before duties
Research portfolio: code, chip and papers in one page
Reading a lab: students, topics and graduation times
Contacting a professor: short, specific, about their work
= Interviews and funding
Research interview: explain one project deeply
Whiteboard design: think aloud and state assumptions
Questions for an advisor: style, funding and expectations
Fellowship application: impact in plain words
Patent basics: new, useful and not obvious
Patents and papers: file before you publish
Startup or PhD: what each asks from your years
= The frontier, part one
Limits of Moore's law: where the next gains come from
Backside power delivery: move supply under the transistors
Photonic computing: multiply with light
Neuromorphic computing: spikes and local memory
Quantum computing: qubits and interference
Cryogenic computing: low temperature, low leakage
Approximate computing: trade accuracy for energy
= The frontier, part two
AI-designed chips: where learning helps the flow
Language models for RTL: what they get right and wrong
Hardware for agents: many short, tool-heavy tasks
Processors for AI agents: where CPU time goes
Memory-centric AI systems: compute follows data
Sustainable computing: carbon from making and using chips
Open hardware: what sharing changes
= Bring it together
Design review one: an accelerator for attention
Design review two: a memory-side accelerator
Design review three: a secure sandbox for agents
Teach-back: explain your ten strongest concepts
Gap list: the concepts you still avoid
Your thesis idea: one page, three questions
Two-year review: what changed in how you think
# DSA and CS fundamentals
= Programming in C
C memory layout: where code, globals, heap and stack live
Pointers: a variable that holds an address
Arrays and pointers: why a[i] means *(a + i)
Structs and unions: fields side by side, or sharing one space
Dynamic allocation: malloc, free and memory leaks
Parameter passing: copies by value, changes through addresses
Scope and lifetime: where a name is visible and how long it lives
= Recursion and complexity
Recursion: a base case and a smaller copy of the problem
Branch and bound: skip choices that cannot beat the best so far
Space complexity: count the memory, including the call stack
Best, worst and average case: same code, different inputs
Recurrence relation: write the cost of recursion as an equation
Master theorem: solve common recurrences at a glance
Amortised analysis: a rare costly step, spread over many cheap ones
= Arrays and strings
Array: constant-time access, costly insertion
Two pointers: move two indexes instead of nesting loops
Sliding window: update a range instead of recomputing it
Prefix sum: answer range sums in constant time
Maximum subarray: Kadane's one-pass idea
String matching: how KMP avoids going back
Bit manipulation: masks, shifts and XOR tricks
= Linear structures
Linked list: cheap insertion, no random access
Doubly linked list: remove a node in constant time
Cycle detection: a slow and a fast pointer must meet
Stack: last in, first out
Expression evaluation: infix to postfix with a stack
Queue and circular buffer: first in, first out in a fixed array
Deque: add and remove at both ends
= Trees
Binary tree: height, leaves and how they relate
Tree traversal: inorder, preorder, postorder and level order
Binary search tree: smaller to the left, larger to the right
Tree deletion: the three cases when removing a node
AVL tree: rotate to keep heights close
Red-black tree: looser balance, fewer rotations
Trie: share prefixes between words
= Heaps and hashing
Binary heap: a tree stored in an array
Building a heap: why it takes linear time
Priority queue: always take the most urgent item
Hash table: jump straight to the right slot
Separate chaining: a list in each slot
Open addressing: probe for the next free slot
Bloom filter: maybe present, or surely absent
= Searching and sorting
Binary search: halve the range each step
Insertion sort: fast on nearly sorted data
Merge sort: stable, predictable, needs extra space
Quicksort: why the pivot matters
Heapsort: sort in place with a heap
Counting and radix sort: sort without comparing
Comparison sort bound: why n log n is the limit
= Design techniques
Divide and conquer: split, solve, combine
Quickselect: find the k-th item without sorting all
Greedy algorithm: when the best local choice is enough
Activity selection: pick the earliest finish first
Huffman coding: short codes for common symbols
Fractional knapsack: take the best value per weight
Backtracking: try, undo, try again
= Dynamic programming, part one
Convex optimisation: one valley, so downhill always works
Memoisation: remember answers from the top down
Optimal substructure: best answers built from best parts
Overlapping subproblems: the same question asked many times
Knapsack problem: take an item or leave it
Coin change: fewest coins, and number of ways
Longest increasing subsequence: from n squared to n log n
= Dynamic programming, part two
Longest common subsequence: compare two strings in a table
Edit distance: insert, delete or replace
Matrix chain multiplication: the order changes the cost
Subset sum: can some items reach the target
Optimal search tree: put popular keys near the root
Floyd-Warshall algorithm: shortest paths between all pairs
Held-Karp algorithm: remember which cities are visited
= Graphs, part one
Graph representation: matrix or adjacency list
A-star search: guide the search with an estimate
Cycles in a graph: find a back edge
Topological sorting: order tasks by what they need
Connected components: group what can be reached
Strongly connected components: reach each other both ways
Bipartite graph: colour it with two colours
= Graphs, part two
Local search: improve one small change at a time
Bellman-Ford algorithm: handle negative edges
Minimum spanning tree: connect everything at least cost
Kruskal's algorithm: add the cheapest safe edge
Prim's algorithm: grow one tree outwards
Disjoint sets: union and find, almost constant time
Maximum flow: the smallest cut sets the limit
= Processes
System call: how a program asks the kernel
Process: a running program and its state
Process control block: what the system saves
Fork and exec: copy a process, then replace it
Context switch: the cost of changing tasks
Thread: shared memory, separate stacks
Inter-process communication: pipes, messages and shared memory
= Scheduling and synchronisation
CPU scheduling: waiting, turnaround and response time
Round robin: how the time slice changes things
Race condition: the result depends on timing
Critical section: one at a time, with progress for all
Semaphore: count what is available
Producer-consumer problem: a shared buffer done safely
Deadlock: four conditions that must all hold
= Memory and files
Banker's algorithm: grant only what stays safe
Paging and segmentation: fixed pieces or logical pieces
Page replacement: FIFO, LRU and the optimal choice
Thrashing: more paging than work
File system: names, blocks and free space
Inode: direct and indirect blocks
Disk scheduling: reorder requests to move less
= Network layers and links
Network layering: each layer serves the one above
Packet and circuit switching: share the link or reserve it
Bandwidth-delay product: how much data is in flight
Error detection: parity, checksum and CRC
Medium access control: take turns on a shared link
Ethernet: frames, addresses and switches
CIDR addressing: prefixes and subnets
= The internet
IP fragmentation: split a packet to fit the link
Network address translation: many devices, one address
Distance vector routing: tell neighbours what you know
Link state routing: everyone builds the whole map
TCP congestion control: slow start, then careful growth
Network socket: bind, listen, accept and connect
DNS and HTTP: from a name to a page
= Database design
ER model: entities, relationships and keys
Relational model: tables, rows and attributes
Keys and integrity: primary, foreign and candidate keys
Relational algebra: select, project and join
Tuple calculus: say what you want, not how
SQL query: group, filter and nest
SQL join: inner, outer and self
= Inside a database
Functional dependency: one value decides another
Normal forms: remove repeated facts step by step
Boyce-Codd normal form: every determinant is a key
Database index: find rows without a full scan
B+ tree: wide nodes mean few disk reads
ACID transaction: all of it or none of it
Two-phase locking: a simple way to stay serialisable
= Finite automata
Deterministic automaton: one move for each symbol
Nondeterministic automaton: many moves, same power
Subset construction: turn an NFA into a DFA
Regular expression: patterns equal to finite automata
DFA minimisation: merge states that act the same
Regular pumping lemma: show a language is not regular
Regular language: what union, star and complement keep
= Grammars and limits
Context-free grammar: rules that build nested structure
Ambiguous grammar: one string, two trees
Pushdown automaton: a finite automaton with a stack
Chomsky hierarchy: four levels of languages
Turing machine: a simple model of any computer
Undecidable problem: no program can always answer
Halting problem: the classic proof by contradiction
= Logic and sets
Propositional logic: truth tables and equivalence
First-order logic: for all, and there exists
Mathematical induction: first step, then every next step
Sets and functions: one-to-one, onto and both
Equivalence relation: split a set into classes
Partial order and lattice: not everything can be compared
Groups and monoids: one operation and its rules
= Counting and graph theory
Permutations and combinations: when order matters
Pigeonhole principle: more items than boxes
Inclusion and exclusion: correct for double counting
Generating function: store a sequence in a series
Graph connectivity: how many cuts break it
Graph matching: pair up without sharing
Euler and Hamilton paths: every edge, or every vertex
= Maths and GATE gaps
Limits and derivatives: continuity, slope, maxima and minima
Integration: add up tiny pieces
LU decomposition: solve many systems quickly
Binomial, Poisson and exponential: when each one fits
Control unit design: hardwired or microprogrammed
Syntax-directed translation: attach actions to grammar rules
Runtime environment: activation records and the stack
`;
