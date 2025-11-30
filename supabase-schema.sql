-- 启用 RLS（如果还没启用）
ALTER TABLE public.wuliao ENABLE ROW LEVEL SECURITY;

-- 创建读取策略（允许所有人查看数据）
CREATE POLICY "Enable read for all users" ON public.wuliao
  FOR SELECT USING (true);

-- 创建插入策略（允许所有人添加数据）
CREATE POLICY "Enable insert for all users" ON public.wuliao
  FOR INSERT WITH CHECK (true);

-- 创建更新策略（允许所有人修改数据）
CREATE POLICY "Enable update for all users" ON public.wuliao
  FOR UPDATE USING (true);

-- 创建删除策略（允许所有人删除数据）
CREATE POLICY "Enable delete for all users" ON public.wuliao
  FOR DELETE USING (true);