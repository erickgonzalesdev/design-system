<?php

namespace Hci\DesignSystem\Livewire;

use Livewire\Component;

class DemoStrip extends Component
{
    public string $mode = 'EDIT';

    public bool $armed = false;

    public int $frames = 0;

    /** @var list<string> */
    public array $modes = ['EDIT', 'TRANSPORT', 'SCOPE'];

    public function selectMode(string $mode): void
    {
        if (in_array($mode, $this->modes, true)) {
            $this->mode = $mode;
        }
    }

    public function toggleArm(): void
    {
        $this->armed = ! $this->armed;
    }

    public function capture(): void
    {
        if (! $this->armed) {
            return;
        }

        $this->frames++;
    }

    public function resetStrip(): void
    {
        $this->armed = false;
        $this->frames = 0;
        $this->mode = 'EDIT';
    }

    public function render()
    {
        return view('hci::livewire.demo-strip');
    }
}
