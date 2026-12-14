--!strict
-- Signal: minimal callback list used by the client state store.

export type Signal<T...> = {
	connect: (self: Signal<T...>, callback: (T...) -> ()) -> (),
	fire: (self: Signal<T...>, T...) -> (),
	callbacks: { (T...) -> () },
}

local Signal = {}

function Signal.new<T...>(): Signal<T...>
	local self = {
		callbacks = {},
	} :: any
	function self.connect(this: any, callback: (T...) -> ())
		table.insert(this.callbacks, callback)
	end
	function self.fire(this: any, ...: T...)
		for _, callback in this.callbacks do
			-- One broken listener must never stop the rest of the UI from updating.
			task.spawn(callback, ...)
		end
	end
	return self
end

return Signal
