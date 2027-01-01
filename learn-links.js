'use strict';
// Where to learn each concept, in the same line order as LEARN_TEXT: a Wikipedia article title, or a full link to a paper, guide or tool.
// Every article was checked to exist on 2 January 2027.
const LEARN_LINKS = `
Research question
https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf
https://safari.ethz.ch/architecture/fall2022/doku.php?id=readings
Originality
Experiment
Ablation (artificial intelligence)
Reproducibility
Geometric mean
Standard deviation
Confidence interval
Statistical hypothesis test
Error bar
Speedup
Pareto frontier
Two's complement
Boolean algebra
Karnaugh map
Multiplexer
Binary decoder
Fixed-point arithmetic
Floating-point arithmetic
Adder (electronics)#Ripple-carry adder
Carry-lookahead adder
Kogge–Stone adder
Carry-save adder
Booth's multiplication algorithm
Wallace tree
Multiply–accumulate operation
Flip-flop (electronics)
Flip-flop (electronics)#Timing parameters
Flip-flop (electronics)
Clock rate
Metastability (electronics)
Metastability (electronics)
Reset (computing)
Moore machine
Mealy machine
State encoding for low power
Datapath
Shift register
Arbiter (electronics)
https://zipcpu.com/blog/2021/08/28/axi-rules.html
Verilog
Verilog
SystemVerilog
Verilog
Register-transfer level
Test bench
Assertion (software development)
FIFO (electronic)#Synchronous FIFO
https://zipcpu.com/blog/2018/07/06/afifo.html
Gray code
https://zipcpu.com/blog/2019/05/22/skidbuffer.html
Flow control (data)
Clock domain crossing
Flow control (data)
Pipeline (computing)
Network throughput
Retiming
Loop unrolling
High-level synthesis
High-level synthesis
Static timing analysis
Random testing
Code coverage
Universal Verification Methodology
SystemVerilog
Universal Verification Methodology
Formal verification
Model checking
Advanced eXtensible Interface
Advanced eXtensible Interface
Advanced Microcontroller Bus Architecture
Memory-mapped I/O and port-mapped I/O
Interrupt
Direct memory access
Serial Peripheral Interface
Lookup table
Field-programmable gate array
Field-programmable gate array
Digital signal processor
Application-specific integrated circuit
High-level synthesis
FPGA prototyping
MOSFET
Threshold voltage
Inverter (logic gate)
CMOS
Logical effort
Fin field-effect transistor
Multigate device
RC time constant
Logical effort
Processor power dissipation
Leakage (electronics)
Dennard scaling
Dark silicon
Power–delay product#EDP
Standard cell
Logic synthesis
Logic synthesis
Static timing analysis
Process corners
Clock gating
Design closure
Static timing analysis
Static timing analysis
Clock skew
Jitter
Static timing analysis
Static timing analysis
Timing closure
Floorplan (microelectronics)
Power network design (IC)
Placement (electronic design automation)
Clock signal
Routing (electronic design automation)
Routing (electronic design automation)
Parasitic extraction
Design rule checking
Layout versus schematic
Voltage drop
Electromigration
Antenna effect
Crosstalk
GDSII
Voltage and frequency scaling
Power gating
Voltage and frequency scaling#Dynamic voltage scaling
Level shifter
Power gating
Power gating
Subthreshold conduction
Stuck-at fault
Scan chain
Automatic test pattern generation
Built-in self-test
JTAG
Semiconductor device fabrication
Redundancy (engineering)
Phase-locked loop
Delay-locked loop
Analog-to-digital converter
Digital-to-analog converter
Sense amplifier
SerDes
Eye pattern
Multi-project wafer service
https://skywater-pdk.readthedocs.io/en/main/
https://openlane2.readthedocs.io/en/latest/
Chiplet
Three-dimensional integrated circuit
Post-silicon validation
Wafer (electronics)
Instruction set architecture
Reduced instruction set computer
RISC-V
Addressing mode
Calling convention
Protection ring
RISC-V
Classic RISC pipeline
Hazard (computer architecture)#Data hazards
Operand forwarding
Classic RISC pipeline
Hazard (computer architecture)#Control hazards (branch hazards)
Hazard (computer architecture)#Structural hazards
Tomasulo's algorithm#Exceptions
Iron law of processor performance
Amdahl's law
Gustafson's law
Little's law
Roofline model
Benchmark (computing)
Computer architecture simulator
Branch predictor
Branch predictor
Branch predictor
Branch target predictor#BTB
Branch predictor
Branch predictor
Branch predictor
Instruction-level parallelism
Scoreboarding
Tomasulo's algorithm
Register renaming
Re-order buffer
Memory disambiguation
Memory disambiguation
Superscalar processor
Very long instruction word
Single instruction, multiple data
Vector processor
Chaining (vector processing)
Simultaneous multithreading
Out-of-order execution
Locality of reference
Cache placement policies#Direct-mapped cache
Cache placement policies
Cache performance measurement and metric
Average memory access time
Cache (computing)
Cache replacement policies
Cache inclusion policy
CPU cache
Victim cache
Cache prefetching
Cache prefetching
CPU cache
Scratchpad memory
Virtual address space
Page table
Translation lookaside buffer
Page fault
Page (computer memory)#Multiple page sizes
Page table
Input–output memory management unit
Cache coherence
MESI protocol
Bus snooping
Directory-based cache coherence
False sharing
Consistency model
Sequential consistency
Linearizability
Compare-and-swap
Lock (computer science)
Barrier (computer science)
Memory barrier
Non-blocking algorithm
Transactional memory
Crossbar switch
Network topology
Bisection bandwidth
Turn restriction routing
Wormhole switching
Network on a chip
Network on a chip
Single instruction, multiple threads
Single instruction, multiple threads
Single instruction, multiple threads
https://docs.nvidia.com/cuda/cuda-programming-guide/
High Bandwidth Memory
CUDA
Volta (microarchitecture)
Domain-specific architecture
Hardware acceleration
Coarse-grained reconfigurable array
Dataflow architecture
Hardware acceleration
Hardware acceleration
https://arxiv.org/abs/1703.09039
Computer architecture simulator
Computer architecture simulator
Gem5
https://github.com/CMU-SAFARI/ramulator2
Computer performance
Design space exploration
Computer architecture simulator
Data center
Latency (engineering)#Tail latency
Remote direct memory access
Compute Express Link
Load balancing (computing)
Fault tolerance
Total cost of ownership
Static random-access memory
Static random-access memory
Dynamic random-access memory
Sense amplifier
Memory refresh
Dynamic random-access memory
Memory geometry
Dynamic random-access memory
CAS latency
Memory timings
Memory bank
Memory controller
Memory controller
Memory geometry
Memory controller
https://people.inf.ethz.ch/omutlu/pub/memory-systems-research_superfri14.pdf
Memory controller
Quality of service
Memory controller
Memory refresh
https://arxiv.org/abs/1712.08304
Row hammer
https://arxiv.org/abs/1904.09724
Error correction code
Hamming code
Chipkill
Soft error
ECC memory#Schemes
Ferroelectricity
Ferroelectric RAM
Fe FET
Hafnium(IV) oxide
Ferroelectric RAM
Ferroelectric RAM
Ferroelectric RAM
Resistive random-access memory
Phase-change memory
Magnetoresistive RAM
Spin-transfer torque
Flash memory
Resistive random-access memory
Non-volatile memory
Floating-gate MOSFET
Multi-level cell
Flash memory
Flash memory controller#Flash translation layer (FTL) and mapping
Write amplification
Wear leveling
Flash memory#Vertical NAND
Random-access memory#Memory wall
https://gwern.net/doc/cs/hardware/2014-horowitz-2.pdf
https://arxiv.org/abs/2012.03112
https://arxiv.org/abs/2012.03112
Memory hierarchy
Virtual memory compression
https://arxiv.org/abs/1903.03988
https://arxiv.org/abs/2012.03112
https://doi.org/10.1145/3123939.3124544
https://doi.org/10.1145/3123939.3124544
https://arxiv.org/abs/2105.12839
https://arxiv.org/abs/2105.12839
https://arxiv.org/abs/2105.03814
https://arxiv.org/abs/2105.03814
https://doi.org/10.1109/isca.2016.12
Kirchhoff's circuit laws
https://doi.org/10.1109/isca.2016.12
https://doi.org/10.1109/isca.2016.12
https://doi.org/10.1038/s41565-020-0655-z
https://doi.org/10.1109/isca.2016.12
https://doi.org/10.1038/s41565-020-0655-z
https://doi.org/10.1109/isca.2018.00040
https://doi.org/10.1109/isca.2018.00040
In-memory processing
Wallace tree
In-memory processing
https://doi.org/10.1145/3297858.3304049
https://doi.org/10.1038/s41565-020-0655-z
https://arxiv.org/abs/2211.05838
https://arxiv.org/abs/2211.05838
https://arxiv.org/abs/2105.03725
https://arxiv.org/abs/2105.03725
Row hammer
https://arxiv.org/abs/2309.06180
https://arxiv.org/abs/2012.03112
Dot product
Matrix multiplication
Eigenvalues and eigenvectors
Singular value decomposition
Gradient
Chain rule
Jacobian matrix and determinant
Random variable
Expected value
Bayes' theorem
Normal distribution
Maximum likelihood estimation
Entropy (information theory)
Kullback–Leibler divergence
Linear regression
Logistic regression
Loss function
Gradient descent
Overfitting
Regularization (mathematics)
Training, validation, and test data sets
Perceptron
Activation function
Multilayer perceptron
Backpropagation
Vanishing gradient problem
Weight initialization
Universal approximation theorem
Stochastic gradient descent
Stochastic gradient descent
https://arxiv.org/abs/1412.6980
Learning rate#Learning rate schedule
Batch normalization
Dropout (neural networks)
Early stopping
Convolutional neural network
https://arxiv.org/abs/1603.07285
Convolutional neural network
Pooling layer
Residual neural network
Convolutional layer#Depthwise separable
https://arxiv.org/abs/1703.09039
Word embedding
Attention (machine learning)
https://arxiv.org/abs/1706.03762
Attention (machine learning)
Transformer (deep learning)
https://arxiv.org/abs/1607.06450
Transformer (deep learning)
Large language model
Language model
Neural scaling law
https://arxiv.org/abs/2309.06180
https://arxiv.org/abs/2311.18677
Softmax function
Mixture of experts
Transfer learning
Fine-tuning (deep learning)
https://arxiv.org/abs/2106.09685
Prompt engineering
Reinforcement learning from human feedback
Retrieval-augmented generation
Leakage (machine learning)
Recurrent neural network
Long short-term memory
Graph neural network
Autoencoder
Diffusion model
Reinforcement learning
https://arxiv.org/abs/2312.00752
https://arxiv.org/abs/2106.08295
https://arxiv.org/abs/2106.08295
Pruning (artificial neural network)
https://arxiv.org/abs/1608.08710
Knowledge distillation
Neural architecture search
Low-rank approximation
Data parallelism
https://arxiv.org/abs/1909.08053
https://arxiv.org/abs/1811.06965
Collective operation
https://arxiv.org/abs/1710.03740
https://arxiv.org/abs/1604.06174
https://arxiv.org/abs/1909.08053
https://arxiv.org/abs/1703.09039
https://arxiv.org/abs/1703.09039
https://arxiv.org/abs/1703.09039
https://arxiv.org/abs/1703.09039
https://arxiv.org/abs/1703.09039
https://arxiv.org/abs/1703.09039
https://doi.org/10.1145/1498765.1498785
https://doi.org/10.1109/ispass.2019.00042
https://arxiv.org/abs/1703.09039
https://arxiv.org/abs/1703.09039
https://arxiv.org/abs/1703.09039
https://doi.org/10.1109/isca.2016.40
https://doi.org/10.1145/3373376.3378514
Loop nest optimization
Systolic array
https://doi.org/10.1109/mc.1982.1653825
https://doi.org/10.1109/mc.1982.1653825
https://arxiv.org/abs/1811.02883
Tensor Processing Unit
https://arxiv.org/abs/1704.04760
https://doi.org/10.1109/hpca47549.2020.00015
https://doi.org/10.1109/ispass.2019.00042
https://doi.org/10.1145/3373376.3378514
https://doi.org/10.1109/ispass.2019.00042
https://doi.org/10.1109/ispass.2019.00042
https://timeloop.csail.mit.edu/
https://accelergy.mit.edu/
https://doi.org/10.1145/3400302.3415639
https://doi.org/10.1109/isca.2016.40
Run-length encoding
https://doi.org/10.1109/isca.2016.40
https://arxiv.org/abs/1807.07928
https://arxiv.org/abs/1807.07928
https://eyeriss.mit.edu/
https://doi.org/10.1109/isca.2016.40
https://arxiv.org/abs/1712.05877
https://arxiv.org/abs/2106.08295
https://doi.org/10.1109/micro.2016.7783722
https://doi.org/10.1109/isca.2018.00069
Bfloat16 floating-point format
Block floating point
Unum (number format)
https://doi.org/10.1109/isca.2016.11
Sparse matrix
https://doi.org/10.1109/hpca47549.2020.00015
https://doi.org/10.1145/3079856.3080254
https://doi.org/10.1145/3352460.3358275
https://doi.org/10.1109/hotchips.2016.7936226
https://arxiv.org/abs/2205.05826
https://doi.org/10.1145/3352460.3358275
https://doi.org/10.1109/hpca.2018.00067
https://doi.org/10.1145/3445814.3446702
http://tensor-compiler.org/
https://arxiv.org/abs/2304.07931
https://arxiv.org/abs/2205.05826
https://arxiv.org/abs/2205.05826
https://arxiv.org/abs/1706.03762
https://doi.org/10.1109/hpca47549.2020.00035
https://arxiv.org/abs/2205.14135
https://arxiv.org/abs/2012.09852
https://arxiv.org/abs/2306.14048
https://arxiv.org/abs/2211.17192
https://www.anyscale.com/blog/continuous-batching-llm-inference
https://arxiv.org/abs/2401.09670
https://arxiv.org/abs/2401.09670
https://arxiv.org/abs/2211.05102
https://arxiv.org/abs/2211.05102
https://arxiv.org/abs/2311.18677
https://arxiv.org/abs/2310.03003
https://arxiv.org/abs/2211.05102
https://aha.stanford.edu/
https://aha.stanford.edu/
https://aha.stanford.edu/
https://aha.stanford.edu/
https://aha.stanford.edu/
https://aha.stanford.edu/
Reconfigurable computing
https://priyanka-raina.github.io/publications/
Non-volatile memory
https://priyanka-raina.github.io/publications/
https://arxiv.org/abs/2206.15472
Low-power electronics
Duty cycle
Energy harvesting
Video codec
High Efficiency Video Coding
https://arxiv.org/abs/1903.03273
Visual odometry
Motion planning
https://arxiv.org/abs/1804.03230
https://arxiv.org/abs/1809.05780
https://doi.org/10.1145/3352460.3358302
https://doi.org/10.1145/3352460.3358302
UCIe
https://doi.org/10.1145/3352460.3358302
https://doi.org/10.1145/3352460.3358302
Cerebras Systems
High Bandwidth Memory
https://arxiv.org/abs/1911.09925
https://www.chisel-lang.org/
https://arxiv.org/abs/1911.09925
https://doi.org/10.1109/iccad45719.2019.8942127
https://doi.org/10.1109/iccad45719.2019.8942127
Bayesian optimization
https://doi.org/10.1145/3282307
https://arxiv.org/abs/1911.09925
https://chipyard.readthedocs.io/en/stable/Customization/RoCC-Accelerators.html
Device driver
Cache coherence
https://arxiv.org/abs/1911.02549
https://arxiv.org/abs/1911.02549
https://arxiv.org/abs/1911.02549
Performance per watt
International Roadmap for Devices and Systems
https://arxiv.org/abs/1911.02549
https://arxiv.org/abs/1703.09039
https://arxiv.org/abs/1703.09039
https://doi.org/10.1145/3282307
https://arxiv.org/abs/1703.09039
Lexical analysis
Parsing#Parser
Abstract syntax tree
Type system#Type checking
Intermediate representation
Three-address code
Control-flow graph
Basic block
Dominator (graph theory)
Static single-assignment form
Static single-assignment form
Live-variable analysis
Reaching definition
Alias analysis
Constant folding
Dead-code elimination
Common subexpression elimination
Loop-invariant code motion
Inline expansion
Strength reduction
Peephole optimization
Instruction selection
Instruction scheduling
Register allocation
Graph coloring
Register allocation
Software pipelining
Automatic vectorization
Data dependency
Loop interchange
Loop fission and fusion
Polytope model
Loop nest optimization
Polytope model
Polytope model
LLVM
https://llvm.org/docs/WritingAnLLVMNewPMPass.html
https://mlir.llvm.org/
https://mlir.llvm.org/docs/DefiningDialects/
https://mlir.llvm.org/docs/DialectConversion/
https://mlir.llvm.org/docs/PatternRewriter/
https://summerofcode.withgoogle.com/
Automatic differentiation
https://arxiv.org/abs/1802.04799
https://halide-lang.org/
https://halide-lang.org/
https://arxiv.org/abs/1802.04799
https://openxla.org/xla
https://arxiv.org/abs/1805.08166
https://aha.stanford.edu/
Instruction selection
https://arxiv.org/abs/1802.04799
https://doi.org/10.1109/isca.2016.42
https://arxiv.org/abs/2004.03082
https://egraphs-good.github.io/
https://arxiv.org/abs/2002.03794
https://arxiv.org/abs/2509.15205
https://circt.llvm.org/
https://doi.org/10.1109/ispass.2019.00042
https://arxiv.org/abs/1910.01500
Ablation (artificial intelligence)
Version control
https://doi.org/10.1109/dac18074.2021.9586216
Differential testing
Fuzzing
SAT solver
Satisfiability modulo theories
Compiler correctness
Software performance testing
https://llvm.org/docs/HowToSubmitABug.html
Threat model
Symmetric-key algorithm
Advanced Encryption Standard
Finite field arithmetic
Block cipher mode of operation
Galois/Counter Mode
Public-key cryptography
Rijndael S-box
AES key schedule
Advanced Encryption Standard
Galois/Counter Mode
Hash function
Hardware random number generator
Timing attack
Side-channel attack
Power analysis
Power analysis#Differential power analysis
Power analysis
Cache timing attack
https://arxiv.org/abs/1801.01203
Differential fault analysis
Sandbox (computer security)
Trusted execution environment
UEFI#Secure Boot
Trusted Computing
RISC-V
Capability Hardware Enhanced RISC Instructions
Sandbox (computer security)
Hardware trojan
Physical unclonable function
Supply chain attack
Information flow (information theory)
Taint checking
Post-quantum cryptography
Vulnerability disclosure#Coordinated vulnerability disclosure
Queueing theory
Markov chain
Monte Carlo method
Regression analysis#Regression model
Linear programming
Integer programming
Dynamic programming
Big O notation
Graph traversal
Shortest path problem
Simulated annealing
Genetic algorithm
Approximation algorithm
NP-hardness
Abstract (summary)
https://simon.peytonjones.org/great-research-paper/
https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1003833
https://simon.peytonjones.org/great-research-paper/
https://simon.peytonjones.org/great-research-paper/
https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1005619
https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1005730
Elevator pitch
https://simon.peytonjones.org/great-research-talk/
https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.0030102
https://simon.peytonjones.org/great-research-talk/
Learning by teaching
Peer feedback
https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.0030044
https://www.cs.virginia.edu/~robins/YouAndYourResearch.html
https://doi.org/10.1145/3282307
https://www.cs.virginia.edu/~robins/YouAndYourResearch.html
Lab notebook
Technology roadmap
https://priyanka-raina.github.io/
https://onurmutlu.org/
https://eems.mit.edu/
https://mitcommlab.mit.edu/eecs/commkit/graduate-school-personal-statement/
Letter of recommendation
Curriculum vitae
Career portfolio
https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.0030121
https://www.eecs.mit.edu/academics/graduate-programs/admission-process/graduate-admissions-faqs/
https://ee.stanford.edu/admissions/phd/faq
Systems design
https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.0030121
https://knight-hennessy.stanford.edu/
https://www.wipo.int/en/web/patents
Novelty (patent)
Startup company
Moore's law
Backside power delivery
Optical computing
Neuromorphic computing
Quantum computing
Cryogenic processor
Approximate computing
https://doi.org/10.1038/s41586-021-03544-w
https://arxiv.org/abs/2309.07544
AI agent
AI agent
https://arxiv.org/abs/2012.03112
Green computing
Open-source hardware
https://doi.org/10.1109/hpca51647.2021.00018
https://arxiv.org/abs/2012.03112
Sandbox (computer security)
Learning by teaching
Spaced repetition
Thesis
Reflective practice
Data segment
Pointer (computer programming)
C syntax
Struct (C programming language)
C dynamic memory allocation
Evaluation strategy
Scope (computer programming)
Recursion (computer science)
Branch and bound
Space complexity
Best, worst and average case
Recurrence relation
Master theorem (analysis of algorithms)
Amortized analysis
Array (data structure)
https://usaco.guide/silver/two-pointers
https://usaco.guide/gold/sliding-window
Prefix sum
Maximum subarray problem
Knuth–Morris–Pratt algorithm
Bit manipulation
Linked list
Doubly linked list
Cycle detection
Stack (abstract data type)
Shunting yard algorithm
Circular buffer
Double-ended queue
Binary tree
Tree traversal
Binary search tree
Binary search tree
AVL tree
Red–black tree
Trie
Binary heap
Binary heap
Priority queue
Hash table
Hash table
Open addressing
Bloom filter
Binary search
Insertion sort
Merge sort
Quicksort
Heapsort
Radix sort
Comparison sort
Divide-and-conquer algorithm
Quickselect
Greedy algorithm
Activity selection problem
Huffman coding
Continuous knapsack problem
Backtracking
Convex optimization
Memoization
Optimal substructure
Overlapping subproblems
Knapsack problem
Change-making problem
Longest increasing subsequence
Longest common subsequence
Edit distance
Matrix chain multiplication
Subset sum problem
Optimal binary search tree
Floyd–Warshall algorithm
Held–Karp algorithm
Adjacency list
A* search algorithm
Cycle (graph theory)
Topological sorting
Component (graph theory)
Strongly connected component
Bipartite graph
Local search (optimization)
Bellman–Ford algorithm
Minimum spanning tree
Kruskal's algorithm
Prim's algorithm
Disjoint-set data structure
Maximum flow problem
System call
Process (computing)
Process control block
Fork–exec
Context switch
Thread (computing)
Inter-process communication
Scheduling (computing)
Round-robin scheduling
Race condition
Critical section
Semaphore (programming)
Producer–consumer problem
Deadlock (computer science)
Banker's algorithm
Memory paging
Page replacement algorithm
Thrashing (computer science)
File system
Inode
I/O scheduling
OSI model
Packet switching
Bandwidth-delay product
Cyclic redundancy check
Medium access control
Ethernet
Classless Inter-Domain Routing
IP fragmentation
Network address translation
Distance-vector routing protocol
Link-state routing protocol
TCP congestion control
Network socket
HTTP
Entity–relationship model
Relational model
Foreign key
Relational algebra
Tuple relational calculus
SQL
Join (SQL)
Functional dependency
Database normalization
Boyce–Codd normal form
Database index
B+ tree
ACID
Two-phase locking
Deterministic finite automaton
Nondeterministic finite automaton
Powerset construction
Regular expression
DFA minimization
Pumping lemma for regular languages
Regular language
Context-free grammar
Ambiguous grammar
Pushdown automaton
Chomsky hierarchy
Turing machine
Undecidable problem
Halting problem
Propositional logic
First-order logic
Mathematical induction
Function (mathematics)
Equivalence relation
Partially ordered set
Group (mathematics)
Combination
Pigeonhole principle
Inclusion–exclusion principle
Generating function
Connectivity (graph theory)
Matching (graph theory)
Eulerian path
Derivative
Integral
LU decomposition
Poisson distribution
Control unit
Syntax-directed translation
Call stack
`.trim().split('\n');
